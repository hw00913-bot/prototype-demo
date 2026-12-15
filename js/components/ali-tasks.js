// 阿里任务在当前页面会话内运行。关掉弹窗或切换菜单不丢失队列和已经接收的结果。
(function () {
  'use strict';
  const states = new Map();
  const callLabels = {
    ANSWERED: '用户接通', NO_ANSWER: '无应答', USER_BUSY: '被叫忙', CALL_FORWARDING: '呼叫转移',
    INCOMING_CALL_BARRED: '限制呼入', CALL_REJECTED: '拒接', POWERED_OFF: '关机',
    NO_USER_RESPONSE: '不在服务区', OPERATOR_BLOCK: '运营商拦截', OTHERS: '其他状态',
    SUSPEND: '停机', CANCEL: '主叫取消', INVALID_NUMBER: '空号', UNAVAILABLE: '暂时无法接通',
    NETWORK_BUSY: '网络忙'
  };

  function findByTaskId(taskId) {
    return MockSceneList.find(task => task.ali && task.ali.TaskId === taskId);
  }

  function getState(task) {
    const taskId = task.ali.TaskId;
    if (!states.has(taskId)) {
      states.set(taskId, {
        task, gateway: window.createAliCallMock(taskId), queue: [], timer: null,
        entries: new Map(), sequence: 0, byDetail: new Map(), records: new Map(), syncing: false, feedback: ''
      });
      Object.assign(task, { filtered: 0, failed: 0, draft: 0, cancelled: 0 });
    }
    return states.get(taskId);
  }

  function notify(state) {
    const counts = { pending: 0, called: 0, filtered: 0, failed: 0, draft: 0, cancelled: 0 };
    for (const row of state.entries.values()) counts[row.kind]++;
    Object.assign(state.task, counts, { assigned: state.entries.size });
    window.Pages['scene-list'].refreshCards();
    window.Pages['sys-scene'].refreshSceneTable();
    document.dispatchEvent(new CustomEvent('ali-calls:update', { detail: state.task.ali.TaskId }));
  }

  // 明细 ID 绑定导入行，通话 ID 归并重复推送与补查。业务流水号可空、可重复。
  function merge(state, ids, report, note) {
    const { task, gateway, records, byDetail } = state;
    const entry = byDetail.get(ids.DetailId);
    if (!entry || !ids.CallId || ids.TaskId !== task.ali.TaskId || records.has(ids.CallId) ||
        String(ids.BatchId) !== String(entry.batch.id)) return false;
    const response = gateway.queryConversationDetailInfoNew({
      TaskId: ids.TaskId, DetailId: ids.DetailId, CallId: ids.CallId
    });
    const detail = response.Data;
    if (response.Success !== true || !detail || detail.TaskId !== ids.TaskId ||
        detail.DetailId !== ids.DetailId || detail.CallId !== ids.CallId ||
        detail.CalledPhone !== entry.input.calleeNumber.trim() || detail.OutId !== entry.input.outId) return false;
    const ali = { ...detail };
    if (report) {
      if (report.callee !== detail.CalledPhone || report.outId !== detail.OutId ||
          report.duration !== detail.Duration || report.smartStatusCode !== detail.CallResult) return false;
      ali.StatusMsg = report.statusMsg;
    }
    if (note && note.callId === ids.CallId && note.taskId === ids.TaskId &&
        note.detailId === ids.DetailId && String(note.batchId) === String(ids.BatchId)) {
      ali.MajorIntent = note.majorIntent;
      ali.ConversationRecord = note.conversationRecord;
      ali.OutputTags = Object.entries(note.outputTags || {}).map(
        ([OutputTagName, OutputTagValue]) => ({ OutputTagName, OutputTagValue })
      );
    }
    records.set(ids.CallId, {
      ali, batchId: entry.batch.id, sceneName: entry.batch.sceneName, sceneCode: entry.batch.sceneCode,
      source: report ? '呼叫回执' : '明细补查'
    });
    entry.row.record = records.get(ids.CallId);
    entry.row.direction = report?.hangupDirection || '';
    return true;
  }

  function receiveReport(report, note, quietly = false) {
    const state = states.get(report?.taskId);
    if (!state) return false;
    const added = merge(state, {
      TaskId: report.taskId, BatchId: report.batchId, DetailId: report.detailId, CallId: report.callId
    }, report, note);
    if (added && !quietly) notify(state);
    return added;
  }

  function schedule(state) {
    const { task, queue } = state;
    while (queue.length && queue[0].batch.entries.every(row => row.kind !== 'pending')) queue.shift();
    if (task.taskStatusCode !== 2 || state.timer !== null || !queue.length) return;
    state.timer = setTimeout(() => {
      state.timer = null;
      if (task.taskStatusCode !== 2) return;
      // 大名单分段处理，同一段只重绘一次，避免 1000 行各启一个定时器。
      const current = queue[0], batch = current.batch;
      const end = Math.min(batch.PhoneNumberList.length, current.index + Math.ceil(batch.PhoneNumberList.length / 5));
      while (current.index < end) {
        const index = current.index++;
        const row = batch.entries[index];
        if (row.kind !== 'pending') continue;
        const { report, note, failure } = state.gateway.execute(batch, index);
        if (failure) {
          row.kind = ['黑名单拦截', '频次拦截', '防骚扰拦截'].includes(failure.FailedReason) ? 'filtered' : 'failed';
          row.failure = failure;
          continue;
        }
        row.kind = 'called';
        row.executedAt = report.originateTime;
        state.byDetail.set(report.detailId, { batch, row, input: row.input });
        if (batch.missLast && index === batch.PhoneNumberList.length - 1) continue;
        receiveReport(report, note, true);
      }
      if (current.index === batch.PhoneNumberList.length) queue.shift();
      notify(state);
      schedule(state);
    }, 600);
  }

  function toggle(state) {
    const { task, gateway } = state;
    const start = task.taskStatusCode === 3;
    const request = { TaskId: task.ali.TaskId };
    const response = start ? gateway.startAiCallTask(request) : gateway.stopAiCallTask(request);
    if (response.Success !== true || response.Data !== true) return response.Message || '无法更新任务状态';
    task.taskStatusCode = start ? 2 : 3;
    if (start) schedule(state);
    else {
      clearTimeout(state.timer);
      state.timer = null;
    }
    notify(state);
  }

  function submit(state, scene, text, missLast, draft = false) {
    let list;
    try { list = JSON.parse(text); } catch { return '名单 JSON 格式有误'; }
    if (!Array.isArray(list) || !list.length || list.length > 1000) return '每批请提交 1 至 1000 条记录';
    const bad = list.findIndex(r => !r || typeof r.calleeNumber !== 'string' || !r.calleeNumber.trim() ||
      (r.outId != null && (typeof r.outId !== 'string' || Array.from(r.outId).length > 128)));
    if (bad !== -1) return '第 ' + (bad + 1) + ' 条请检查被叫号码及业务流水号（最多 128 字符）';
    if (!scene) return '请选择本批业务场景';
    const entries = allocate(state, scene, list);
    if (draft) {
      state.feedback = '';
      notify(state);
      return;
    }
    const error = sendBatch(state, entries, missLast);
    if (error) entries.forEach(row => state.entries.delete(row.key));
    return error;
  }

  function allocate(state, scene, list) {
    const importedAt = Date.now();
    return list.map(input => {
      const row = { key: String(++state.sequence), kind: 'draft', input, scene, importedAt };
      state.entries.set(row.key, row);
      return row;
    });
  }

  function sendBatch(state, entries, missLast = false, example = '') {
    const task = state.task;
    const scene = entries[0].scene;
    const request = { TaskId: task.ali.TaskId, DataType: 'JSON', PhoneNumberList: entries.map(row => row.input) };
    const response = state.gateway.importTaskNumberDatas(request);
    if (response.Success !== true || !response.Data) return response.Message || '名单导入失败';
    const batch = { ...request, id: response.Data, sceneName: scene.name, sceneCode: scene.code, missLast, entries, example };
    const submittedAt = Date.now();
    entries.forEach((row, i) => Object.assign(row, {
      kind: 'pending', submittedAt, batchId: batch.id, detailId: 'ALI-D-' + batch.id + '-' + (i + 1)
    }));
    task.ali.batches.push(batch);
    // 多场景和多个批次共享同一个任务队列。已取消行在执行前跳过。
    state.queue.push({ batch, index: 0 });
    state.feedback = '';
    notify(state);
    schedule(state);
  }

  function sync(state) {
    if (state.syncing) return;
    state.syncing = true;
    state.feedback = '正在同步结果…';
    notify(state);
    setTimeout(() => {
      const pageSize = 10;
      let page = 1, added = 0;
      while (true) {
        const result = state.gateway.queryAiCallDetailPage({
          TaskId: state.task.ali.TaskId, Status: 1, PageNo: page++, PageSize: pageSize
        });
        if (result.Success !== true || !Array.isArray(result.Data?.List)) {
          state.feedback = '同步失败，已收到的通话仍保留，请重试';
          break;
        }
        for (const item of result.Data.List) {
          if (merge(state, item)) added++;
        }
        if (result.Data.List.length < pageSize) {
          state.feedback = '同步完成，本次新增 ' + added + ' 通';
          break;
        }
      }
      state.syncing = false;
      notify(state);
    }, 350);
  }

  function records() {
    return [...states.values()].flatMap(state => [...state.records.values()]);
  }

  function hasImports() {
    return [...states.values()].some(state => state.entries.size > 0);
  }

  function manage(id, originSceneId) {
    const task = MockSceneList.find(t => t.id === id && t.ali);
    if (!task || document.querySelector('.ali-task-dialog')) return;
    const scenes = window.Pages['sys-scene'].getAliScenes(task.ali.TaskId);
    if (!scenes.length) return;
    const state = getState(task);
    const box = document.createElement('dialog');
    box.className = 'ali-task-dialog';
    box.setAttribute('aria-labelledby', 'aliManageTitle');
    box.innerHTML = `
      <div class="ali-head">
        <div><h2 id="aliManageTitle"></h2><div class="ali-meta"></div></div>
        <button type="button" data-toggle class="btn btn-primary"></button>
      </div>
      <div class="ali-stats">
        <div>已分配<strong data-stat="assigned"></strong></div>
        <div>待呼叫<strong data-stat="pending"></strong></div>
        <div>已呼叫<strong data-stat="called"></strong></div>
        <div>已收话单<strong data-stat="received"></strong></div>
      </div>
      <form>
        <label class="ali-scenes">关联业务场景<select id="aliBatchScene"></select></label>
        <div class="ali-list-label">
          <label for="aliImportList">导入被叫名单（JSON 数组）</label>
          <button type="button" class="ali-example">填入示例名单</button>
        </div>
        <textarea id="aliImportList" required spellcheck="false" rows="4" placeholder='[{"calleeNumber":"13800000001","outId":"visit-01"}]'></textarea>
        <label class="ali-draft-check"><input type="checkbox" id="aliDraftOnly"> 仅暂存到已分配，稍后提交阿里</label>
        <div class="ali-import-actions">
          <label><input type="checkbox" id="aliMissLast"> 模拟漏收本批最后一通回执</label>
          <button class="btn btn-primary" type="submit">导入名单</button>
        </div>
        <p role="alert"></p>
      </form>
      <div class="ali-feedback" role="status" aria-live="polite">
        <p class="ali-receipt"></p><p class="ali-progress"></p><p id="aliSyncFeedback"></p>
      </div>
      <div class="ali-footer">
        <button type="button" class="btn btn-default" data-close>关闭</button>
        <button type="button" class="btn btn-default" data-overview>查看外呼</button>
        <button type="button" class="btn btn-default" data-sync>同步结果</button>
        <button type="button" class="btn btn-primary" data-view>查看通话记录</button>
      </div>`;
    const get = selector => box.querySelector(selector);
    get('h2').textContent = task.name;
    const sceneInput = get('#aliBatchScene');
    for (const scene of scenes) sceneInput.add(new Option(scene.name + '（' + scene.code + '）', scene.id));
    sceneInput.value = String(originSceneId ?? scenes[0].id);
    sceneInput.disabled = scenes.length === 1;
    const toggleButton = get('[data-toggle]');
    const input = get('textarea');
    const miss = get('#aliMissLast');
    const draft = get('#aliDraftOnly');
    draft.onchange = () => {
      miss.disabled = draft.checked;
      if (draft.checked) miss.checked = false;
    };
    const error = get('[role=alert]');

    function update() {
      const running = task.taskStatusCode === 2;
      const last = task.ali.batches.at(-1);
      const missing = task.called - state.records.size;
      get('.ali-meta').textContent = '任务 ID ' + task.ali.TaskId + ' · ' + (running ? '进行中' : '已暂停') + ' · 本地模拟';
      toggleButton.textContent = running ? '暂停任务' : '启动任务';
      toggleButton.className = 'btn ' + (running ? 'btn-default' : 'btn-primary');
      for (const key of ['assigned', 'pending', 'called']) get('[data-stat="' + key + '"]').textContent = task[key];
      get('[data-stat="received"]').textContent = state.records.size;
      get('.ali-receipt').textContent = last ? '最近批次 ' + last.id + '，已导入 ' + last.PhoneNumberList.length + ' 条' : '';
      let tip = '导入名单后启动任务，通话结果将自动出现在通话记录中。';
      if (task.pending) tip = running ? '正在模拟外呼，关闭弹窗后仍会继续。' : '有 ' + task.pending + ' 条待呼叫，请启动任务。';
      else if (last) tip = '本次已拨打 ' + task.called + ' 通。';
      else if (running) tip = '任务已启动，导入后将自动外呼。';
      if (task.draft) tip = (last ? tip + ' ' : '') + '中台已暂存 ' + task.draft + ' 条，请到「呼叫名单 → 已分配」勾选并提交。';
      if (missing) tip += ' 还有 ' + missing + ' 通未收到回执，可点「同步结果」补查。';
      get('.ali-progress').textContent = tip;
      get('#aliSyncFeedback').textContent = state.feedback;
      get('[data-sync]').disabled = !task.called || state.syncing;
      get('[data-view]').disabled = !last;
      get('[data-overview]').hidden = !!document.getElementById('sceneDetailBackdrop');
    }

    toggleButton.onclick = () => { error.textContent = toggle(state) || ''; };
    get('.ali-example').onclick = () => {
      input.value = '[\n  {"calleeNumber":"13800000001","outId":"visit-01"},\n  {"calleeNumber":"13900000002","outId":"visit-02"}\n]';
      error.textContent = '';
    };
    get('form').onsubmit = event => {
      event.preventDefault();
      const scene = scenes.find(s => String(s.id) === sceneInput.value);
      error.textContent = submit(state, scene, input.value, miss.checked, draft.checked) || '';
      if (!error.textContent) {
        input.value = '';
        miss.checked = false;
        draft.checked = false;
        miss.disabled = false;
      }
    };
    get('[data-sync]').onclick = () => sync(state);
    get('[data-overview]').onclick = () => {
      box.close();
      openView(task.id, Number(sceneInput.value));
    };
    get('[data-view]').onclick = () => {
      box.close();
      if (!document.getElementById('sub-result').classList.contains('open')) {
        window.Nav.toggleMenu(document.getElementById('nav-result'), 'result');
      }
      window.Nav.navigateTo('result-records', 'result-records');
      window.Pages['result-records'].showForAliTask(task.ali.TaskId);
    };
    get('[data-close]').onclick = () => box.close();
    document.addEventListener('ali-calls:update', update);
    box.onclose = () => {
      document.removeEventListener('ali-calls:update', update);
      box.remove();
    };
    document.body.append(box);
    update();
    box.showModal();
  }

  const examples = window.MockAliExamples;
  const intentProfile = window.CallAnalytics.profile(examples.grades);
  const groupLabels = { draft: '待提交', pending: '待呼叫', called: '已呼叫', filtered: '已过滤', failed: '呼叫失败', cancelled: '已取消' };
  function formatTime(value) {
    return value ? new Date(value + 8 * 3600000).toISOString().slice(0, 19).replace('T', ' ') : '';
  }

  function roster(task) {
    const state = getState(task);
    return Array.from(state.entries.values(), row => {
      const ali = row.record?.ali;
      const tags = ali ? [
        examples.intentMap[ali.MajorIntent],
        ...(ali.OutputTags || []).filter(t => t.OutputTagName === '关注点').flatMap(t => t.OutputTagValue.split('、'))
      ].filter(Boolean) : [];
      const latest = row.kind === 'called' ? {
        status: ali ? callLabels[ali.CallResult] || '未知结果' : '待补查',
        connected: ali?.CallResult === 'ANSWERED', seconds: ali?.Duration, tags,
        startTime: ali ? formatTime(ali.StartCallTime) : row.executedAt,
        duration: ali ? ali.Duration + '秒' : '—', sessionId: ali?.CallId,
        direction: row.direction, intent: ali?.MajorIntent, source: row.record?.source
      } : null;
      const raw = state.gateway.status(row.detailId);
      return {
        key: row.key, phone: row.input.calleeNumber.trim(), outId: row.input.outId, name: row.scene.name,
        importedAt: formatTime(row.importedAt), submittedAt: formatTime(row.submittedAt),
        batchId: row.batchId, detailId: row.detailId, group: groupLabels[row.kind],
        canCancel: row.kind === 'pending' && raw === 0,
        execStatus: raw === 0 ? '初始化' : '等待呼叫中',
        calls: latest ? [latest] : [], latest, result: latest || (row.failure && {
          status: row.failure.FailedReason, code: row.failure.Status, startTime: formatTime(row.failure.CallingTime)
        })
      };
    });
  }

  function overview(task, levels = intentProfile.levels) {
    const rows = roster(task);
    const unique = list => new Set(list.map(r => r.phone)).size;
    const imported = unique(rows);
    const filtered = unique(rows.filter(r => r.group === '已过滤'));
    const byPhone = new Map();
    const connected = [];
    let totalCalls = 0;
    for (const row of rows) {
      if (!row.latest) continue;
      const call = row.latest;
      if (!byPhone.has(row.phone)) byPhone.set(row.phone, { calls: [] });
      const customer = byPhone.get(row.phone);
      customer.calls.push(call);
      customer.latest = call;
      if (call.connected) connected.push(call);
      totalCalls++;
    }
    const customers = [...byPhone.values()];
    const answered = customers.filter(c => c.calls.some(call => call.connected)).length;
    const { percent, summarize } = window.CallAnalytics;
    const withDirection = connected.filter(call => call.direction);
    const stats = {
      imported, pending: task.pending, called: customers.length, totalCalls, answered,
      answerRate: percent(answered, customers.length), filtered, filteredRate: percent(filtered, imported),
      avgDuration: connected.length ? Math.round(connected.reduce((sum, c) => sum + c.seconds, 0) / connected.length) : 0,
      hangupRate: withDirection.length ? percent(withDirection.filter(c => c.direction === '用户').length, withDirection.length) : '—'
    };
    return summarize({ stats, customers, connected, levels, profile: intentProfile, focusTags: examples.topics });
  }

  function taskDetail(task) {
    const state = getState(task);
    const detail = state.gateway.queryAiCallTaskDetail().Data;
    const summary = state.gateway.queryAiCallTaskPage().Data.List.find(d => d.TaskId === task.ali.TaskId);
    return { ...detail, ...summary, created: formatTime(summary.CreateTime),
      started: formatTime(detail.RealStartTime), received: state.records.size,
      scenes: window.Pages['sys-scene'].getAliSceneNames(task.ali.TaskId) };
  }

  function importExample(task, type, originSceneId) {
    if (task.assigned || !['overview', 'roster'].includes(type)) return;
    const scenes = window.Pages['sys-scene'].getAliScenes(task.ali.TaskId);
    const scene = scenes.find(s => s.id === originSceneId) || scenes[0];
    if (!scene) return;
    const state = getState(task);
    const list = examples[type].map((_, i) => ({
      calleeNumber: String(13800003001 + i), outId: type + '-' + (i + 1)
    }));
    const rows = allocate(state, scene, list);
    const error = sendBatch(state, rows, false, type);
    if (error) {
      rows.forEach(r => state.entries.delete(r.key));
      notify(state);
    }
    showToast(error || '已导入 ' + list.length + ' 条' + (task.taskStatusCode === 2 ? '' : '，请启动任务'), error ? 'warning' : 'success');
  }

  function updateDrafts(task, keys, send) {
    const state = getState(task);
    const rows = keys.map(key => state.entries.get(key)).filter(row => row?.kind === 'draft');
    if (!send) {
      rows.forEach(row => state.entries.delete(row.key));
      notify(state);
      return rows.length;
    }
    const grouped = new Map();
    for (const row of rows) {
      if (!grouped.has(row.scene)) grouped.set(row.scene, []);
      grouped.get(row.scene).push(row);
    }
    let submitted = 0;
    for (const group of grouped.values()) {
      for (let i = 0; i < group.length; i += 1000) {
        const chunk = group.slice(i, i + 1000);
        if (!sendBatch(state, chunk)) submitted += chunk.length;
      }
    }
    return submitted;
  }

  function cancel(task, keys) {
    const state = getState(task);
    const rows = keys.map(k => state.entries.get(k)).filter(r => r?.detailId);
    const ids = rows.map(r => r.detailId);
    const result = state.gateway.cancelAiCallDetails({ TaskId: task.ali.TaskId, DetailIdList: ids });
    if (!result.Success) return 0;
    for (const row of rows) {
      if (!result.Data.FailedDetails[row.detailId]) row.kind = 'cancelled';
    }
    notify(state);
    return result.Data.SucceedCount;
  }

  function openView(id, sceneId) {
    if (!document.getElementById('sceneDetailBackdrop')) {
      if (!document.querySelector('.scene-card-grid')) {
        if (!document.getElementById('sub-scene').classList.contains('open')) {
          window.Nav.toggleMenu(document.getElementById('nav-scene'), 'scene');
        }
        window.Nav.navigateTo('scene-list', 'scene-list');
      }
      window.Pages['scene-list'].showDetail(id, sceneId);
    }
  }

  function toggleTask(task) {
    const error = toggle(getState(task));
    if (error) showToast(error, 'warning');
  }

  window.AliTasks = {
    manage, findByTaskId, hasImports, records, receiveReport, callLabels, overview, roster, intentProfile,
    importExample, taskDetail, toggleTask, openView, cancel, updateDrafts,
    syncResults: task => sync(getState(task)),
    syncFeedback: task => {
      const state = getState(task);
      return { syncing: state.syncing, text: state.feedback, missing: task.called - state.records.size };
    }
  };
})();
