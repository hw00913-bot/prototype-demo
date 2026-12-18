/* 京东演示的任务关联与跨页面状态。 */
(function () {
  'use strict';

  const platform = '京东言犀';
  const fixture = window.MockJdYanxi;
  const bindings = new Map();
  const taskOwners = new Map();
  const states = new Map();
  const batchLimit = 500;
  const validPhone = /^1[3-9]\d{9}$/;

  function taskKey(task) {
    return JSON.stringify([task.tenantId, task.botId, task.jobId].map(String));
  }

  function botsFor(accountId) {
    const account = fixture.accounts.find(item => item.id === accountId);
    return account ? fixture.bots.filter(bot => bot.tenantId === account.tenantId) : [];
  }

  function mockTaskList(request) {
    const { botId, jobIds } = JSON.parse(request.params);
    const result = fixture.jobs.filter(job =>
      job.tenantId === request.tenantId && job.botId === String(botId) && jobIds.includes(Number(job.jobId))
    );
    return { code: '10000', state: 1, data: { result } };
  }

  function findTask({ accountId, botId, jobId }, sceneId = null) {
    const account = fixture.accounts.find(item => item.id === accountId);
    if (!account) return { error: '请选择京东演示账号' };
    const bot = botsFor(accountId).find(item => item.id === botId);
    if (!bot) return { error: '请选择该账号下的京东机器人' };
    if (!/^[1-9]\d*$/.test(jobId) || !Number.isSafeInteger(Number(jobId))) {
      return { error: '请输入有效的京东任务 ID' };
    }
    const response = mockTaskList({
      caller: 'demo-caller',
      sign: 'demo-sign-placeholder',
      tenantId: account.tenantId,
      params: JSON.stringify({ botId: Number(botId), jobIds: [Number(jobId)], currentPage: '1', pageSize: '10' })
    });
    const task = response.data.result[0];
    if (!task) {
      const elsewhere = fixture.jobs.some(item => item.jobId === jobId);
      return { error: elsewhere ? '任务不属于所选租户或机器人' : '未查到该京东任务，请核对任务 ID' };
    }
    const owner = taskOwners.get(taskKey(task));
    if (owner !== undefined && owner !== sceneId) return { error: '该京东任务已关联其他场景' };
    return { task: { ...task, accountId, accountName: account.name, botName: bot.name } };
  }

  function bindScene(sceneId, sceneName, selection) {
    const result = findTask(selection, sceneId);
    if (result.error) return result;
    if (bindings.has(sceneId)) return { error: '场景已关联京东任务' };

    const { task } = result;
    const id = window.MockSceneList.reduce((highest, item) => Math.max(highest, item.id || 0), 0) + 1;
    const card = {
      id, name: task.jobName, platform, source: '手动导入',
      assigned: 0, pending: 0, called: 0, taskStatusCode: fixture.status[task.status].code,
      jd: { ...task, sceneId, sceneName }
    };
    taskOwners.set(taskKey(task), sceneId);
    bindings.set(sceneId, card);
    const state = {
      card, customers: new Map(), drafts: new Map(), records: new Map(), remoteRecords: [], history: [], pendingRuns: 0,
      failNextQuery: task.status === 'stopped'
    };
    state.requestCheck = window.createResultCheck({
      platform, taskId: card.jd.jobId,
      active: () => card.jd.status === 'running' && (state.pendingRuns > 0 || card.pending > 0),
      check: () => reconcile(state)
    });
    if (task.status === 'stopped') {
      const customer = { ...fixture.closedCustomer, importedAt: '2026-12-10 09:00:00', submittedAt: '2026-12-10 09:00:00' };
      state.customers.set(customer.phone, customer);
      state.history.push({
        id: task.jobId + '-1', fileName: '历史演示名单.csv', time: customer.importedAt,
        total: 1, success: 1, duplicates: 0, failures: [], batches: [1]
      });
      const call = createCall(card.jd, customer, fixture.closedAttempt);
      state.remoteRecords.push(call);
      mergeAttempt(state, normalizeAttempt(state, callbackValues(call)));
    }
    states.set(card.id, state);
    updateCounts(state);
    window.MockSceneList.push(card);
    if (task.status === 'stopped' && state.customers.size) state.requestCheck(true);
    return { card };
  }

  function bindPresetScenes() {
    const sceneRows = window.MockSceneRows;
    const cards = window.MockSceneList;
    const firstPresetIndex = cards.length;
    let nextId = sceneRows.reduce((highest, row) => Math.max(highest, row.id || 0), 0) + 1;
    for (const { scene, ...selection } of fixture.prelinkedScenes ?? []) {
      const result = bindScene(nextId, scene.name, selection);
      if (result.error) {
        console.warn(`京东演示任务 ${selection.jobId} 关联失败`, result.error);
        continue;
      }
      sceneRows.push({
        ...scene, id: nextId, sceneId: 'JD-SCENE-' + nextId,
        platform, importMode: result.card.source
      });
      nextId += 1;
    }
    const presetCards = cards.splice(firstPresetIndex);
    cards.unshift(...presetCards);
    return presetCards;
  }

  function statusLabel(status) {
    return fixture.status[status]?.label || '未知状态';
  }

  function printTime(ms) {
    return new Date(ms + 8 * 3600000).toISOString().slice(0, 19).replace('T', ' ');
  }

  function notify(state) {
    document.dispatchEvent(new CustomEvent('jd-yanxi:update', { detail: { taskId: state.card.id } }));
  }

  function updateCounts(state) {
    const rows = roster(state.card);
    const count = group => rows.filter(row => row.group === group).length;
    // 已分配按记录定义取「已落库、待提交京东」的待分发名单，不含已提交客户。
    Object.assign(state.card, {
      assigned: state.drafts.size, draft: state.drafts.size, pending: count('待呼叫'),
      called: count('已呼叫'), filtered: count('已过滤'), failed: count('呼叫失败')
    });
  }

  function stateForEvent(sourceTenantId, payload) {
    if (payload?.code !== '10000' || !payload.data || !sourceTenantId) return null;
    const data = payload.data;
    const sceneId = taskOwners.get(taskKey({ tenantId: sourceTenantId, botId: data.botId, jobId: data.jobId }));
    const card = bindings.get(sceneId);
    return card ? states.get(card.id) : null;
  }

  function receiveStatus(sourceTenantId, payload) {
    const state = stateForEvent(sourceTenantId, payload);
    const data = payload?.data;
    if (!state || String(data.tenantId) !== String(sourceTenantId) || !Object.hasOwn(fixture.status, data.status)) {
      return { code: 'DEMO_REJECTED', message: '任务状态无法归属' };
    }
    state.card.jd.status = data.status;
    state.card.taskStatusCode = fixture.status[data.status].code;
    if (state.customers.size) {
      if (data.status === 'running') state.requestCheck();
      if (data.status === 'finished' || data.status === 'stopped') state.requestCheck(true);
    }
    notify(state);
    return { code: '10000' };
  }

  // 回调为逗号分隔文本，滚动明细为对象数组。没有标签时保留空值。
  function intentNames(labels) {
    const names = Array.isArray(labels) ? labels.map(item => item?.intentName)
      : typeof labels === 'string' ? labels.split(',') : [];
    return [...new Set(names.map(name => typeof name === 'string' ? name.trim() : '').filter(Boolean))];
  }

  function normalizeAttempt(state, data) {
    const phone = String(data.phone ?? '');
    const sessionId = String(data.sessionId ?? '').trim();
    const code = Number(data.statusCode);
    const rejected = fixture.filteredByCode[code] || fixture.failedByCode[code];
    const duration = rejected ? 0 : Number(data.duration);
    const redialTimes = Number(data.redialTimes);
    const status = rejected || fixture.statusByPhone[code];
    const startTime = String(data.startTime ?? '').replace(/ (\d\d)-(\d\d)-(\d\d)$/, ' $1:$2:$3');
    const timestamp = Date.parse(startTime.replace(' ', 'T') + '+08:00');
    const endTimestamp = timestamp + duration * 1000;
    if (!sessionId || !state.customers.has(phone) || !status || !Number.isFinite(new Date(endTimestamp).getTime()) ||
        !Number.isSafeInteger(duration) || duration < 0 || !Number.isSafeInteger(redialTimes) || redialTimes < 0) return null;
    const jd = state.card.jd;
    return {
      platform, phone, sceneName: jd.sceneName, sceneId: jd.sceneId, jobId: jd.jobId,
      sessionId, redialTimes, status, startTime, endTime: printTime(endTimestamp), duration: duration + '秒',
      code, group: fixture.filteredByCode[code] ? '已过滤' : rejected ? '呼叫失败' : '已呼叫',
      seconds: duration, connected: code === 5, tags: intentNames(data.intentLabels),
      hangNode: data.hangNodeName || '',
      dialog: Array.isArray(data.dialog) ? data.dialog.filter(function (line) { return line && typeof line.text === 'string'; }) : []
    };
  }

  function mergeAttempt(state, record) {
    if (state.records.has(record.sessionId)) return false;
    state.records.set(record.sessionId, record);
    return true;
  }

  function callbackValues(data) {
    return {
      phone: data.phone, sessionId: data.sid, statusCode: data.callStatus,
      duration: data.callDuration, startTime: data.startTime, redialTimes: data.redialTimes,
      intentLabels: data.intentLabels, hangNodeName: data.hangNodeName, dialog: data.dialog
    };
  }

  function receiveResult(sourceTenantId, payload, quietly = false) {
    const state = stateForEvent(sourceTenantId, payload);
    if (!state) return { code: 'DEMO_REJECTED', message: '通话结果无法归属' };
    const record = normalizeAttempt(state, callbackValues(payload.data));
    const prior = record && state.records.get(record.sessionId);
    if (!record || (prior && prior.phone !== record.phone)) {
      return { code: 'DEMO_REJECTED', message: '通话明细缺少有效会话或客户' };
    }
    if (mergeAttempt(state, record) && !quietly) {
      updateCounts(state);
      notify(state);
    }
    return { code: '10000', message: '' };
  }

  function sendStatus(state, status) {
    const jd = state.card.jd;
    receiveStatus(jd.tenantId, {
      code: '10000', state: 'SUCCESS',
      data: { tenantId: Number(jd.tenantId), botId: Number(jd.botId), jobId: Number(jd.jobId), status }
    });
  }

  function createCall(jd, customer, sample) {
    return {
      ...sample,
      sid: customer.phone === fixture.customer.phone || sample === fixture.closedAttempt
        ? sample.sid : `${sample.sid}-p${customer.sequence}`,
      jobId: Number(jd.jobId), botId: Number(jd.botId), cid: Number(jd.contextId),
      userName: customer.name, phone: customer.phone, jobName: jd.jobName, jobType: jd.jobType, jobPhoneCalls: []
    };
  }

  function scheduleCalls(state, customers) {
    const jd = state.card.jd;
    state.pendingRuns += 1;
    setTimeout(() => sendStatus(state, 'running'), 250);
    setTimeout(() => {
      for (const customer of customers) {
        const samples = customer.exampleCall ? [customer.exampleCall] : fixture.attempts[jd.jobId];
        samples.forEach((sample, index) => {
          const data = createCall(jd, customer, sample);
          state.remoteRecords.push(data);
          if (index === 0) receiveResult(jd.tenantId, { code: '10000', state: 'SUCCESS', data }, true);
        });
      }
      updateCounts(state);
      notify(state);
    }, 750);
    setTimeout(() => {
      state.pendingRuns -= 1;
      if (!state.pendingRuns && !state.card.pending && jd.status === 'running') sendStatus(state, 'finished');
    }, 1100);
  }

  function parseList(text) {
    const rows = [];
    let row = [];
    let field = '';
    let quoted = false;
    const source = text.replace(/^\uFEFF/, '');
    const separator = source.split(/\r?\n/, 1)[0].includes('\t') ? '\t' : ',';
    for (let index = 0; index < source.length; index += 1) {
      const character = source[index];
      if (character === '"') {
        if (quoted && source[index + 1] === '"') {
          field += '"';
          index += 1;
        } else quoted = !quoted;
      } else if (!quoted && character === separator) {
        row.push(field.trim());
        field = '';
      } else if (!quoted && (character === '\n' || character === '\r')) {
        row.push(field.trim());
        if (row.some(Boolean)) rows.push(row);
        row = [];
        field = '';
        if (character === '\r' && source[index + 1] === '\n') index += 1;
      } else field += character;
    }
    if (quoted) throw new Error('文件中有未关闭的引号，请检查名单格式');
    row.push(field.trim());
    if (row.some(Boolean)) rows.push(row);
    const header = rows.shift() || [];
    const nameIndex = header.findIndex(label => ['姓名', '客户姓名'].includes(label));
    const phoneIndex = header.findIndex(label => ['手机号', '手机号码', '号码'].includes(label));
    if (nameIndex < 0 || phoneIndex < 0) throw new Error('首行需包含“姓名”和“手机号”两列');
    if (!rows.length) throw new Error('名单中没有可导入的行');
    return rows.map(fields => ({ name: fields[nameIndex] || '', phone: fields[phoneIndex] || '' }));
  }

  function mockAppend(state, { params }) {
    const seen = new Set();
    const duplicates = [];
    const accepted = [];
    for (const customer of params.customers) {
      if (state.customers.has(customer.phone) || seen.has(customer.phone)) {
        duplicates.push({ ...customer, errorMsg: '同一任务中该号码已存在' });
      } else {
        seen.add(customer.phone);
        accepted.push(customer);
      }
    }
    return {
      accepted,
      body: {
        code: duplicates.length ? 'D3300' : '10000', state: duplicates.length ? 0 : 1,
        data: { jobId: params.jobId, total: params.customers.length, successfulCount: accepted.length,
          invalidCount: duplicates.length, invalidList: duplicates, duplicateList: duplicates, callbackUrl: '' }
      }
    };
  }

  // 示例名单与人工上传共享追加回执、异步回调和补查。示例话单不进入请求参数。
  function importExample(card) {
    if (states.get(card.id).customers.size || !fixture.attempts[card.jd.jobId] || card.jd.status === 'stopped') return;
    const rows = [fixture.customer];
    const calls = new Map();
    fixture.exampleCalls.forEach((sample, index) => {
      const phone = '13800001' + String(index + 1).padStart(3, '0');
      rows.push({ name: '演示客户' + String.fromCharCode(66 + index), phone });
      calls.set(phone, {
        ...fixture.attempts[card.jd.jobId][0], callStatus: sample.callDuration ? 5 : 9,
        hangNodeName: sample.callDuration ? '会话结束' : '', ...sample
      });
    });
    return appendList(card, rows, '京东示例名单.csv', { calls });
  }

  // 分类示例为独立入口。两个排队号码的模拟结果暂留在京东侧，补查时才会回到中台。
  function importRosterExample(card) {
    if (states.get(card.id).customers.size || card.jd.status === 'stopped' || !fixture.attempts[card.jd.jobId]) return;
    const rows = fixture.rosterSamples.map((sample, i) => ({
      name: sample.name, phone: '13900002' + String(i + 1).padStart(3, '0')
    }));
    return appendList(card, rows, '京东分类示例.csv', { rosterExample: true });
  }

  const rosterDialog = [
    { role: '机器人', text: '您好，这里是东风日产门店，跟您同步一下冬季购车优惠活动的信息，方便简单聊两句吗？' },
    { role: '客户', text: '方便，你说。' },
    { role: '机器人', text: '本月到店有置换补贴和试驾礼，我帮您登记意向，稍后把详细地址发给您，感谢接听，再见。' }
  ];
  function simulateRosterResults(state, customers) {
    const jd = state.card.jd;
    const first = fixture.attempts[jd.jobId][0];
    // 分类示例截取任务开始十分钟后的名单，未呼行只带排队状态，不生成会话。
    const snapshotTime = Date.parse(fixture.taskInfo[jd.jobId].timingStartTime.replace(' ', 'T') + '+08:00') + 600000;
    customers.forEach((customer, index) => {
      const sample = fixture.rosterSamples[index];
      const pending = sample.callStatus === 1;
      const status = pending ? sample.next : sample.callStatus;
      const data = createCall(jd, customer, {
        ...first, callStatus: status, callDuration: sample.callDuration || (status === 5 ? 26 : 0),
        startTime: first.startTime.slice(0, 13) + '-' + String(pending ? 20 + index : index).padStart(2, '0') + '-00',
        intentLabels: sample.intentLabels || (status === 5 ? '有意向,车型价格' : ''),
        hangNodeName: sample.hangNodeName || (status === 5 ? '会话结束' : ''),
        dialog: status === 5 ? rosterDialog : undefined
      });
      if (fixture.statusByPhone[status]) state.remoteRecords.push(data);
      if (pending) {
        customer.execStatus = sample.execStatus;
        customer.waitAsOf = snapshotTime;
      } else {
        receiveResult(jd.tenantId, { code: '10000', data }, true);
      }
    });
    state.rosterExample = true;
    updateCounts(state);
    sendStatus(state, 'running');
  }

  // 暂存是中台行为。未交给京东前可以移除，提交时仍走原追加校验与 500 行拆批。
  function removeDrafts(card, phones) {
    const state = states.get(card.id);
    const removed = phones.filter(phone => state.drafts.delete(phone)).length;
    updateCounts(state);
    notify(state);
    return removed;
  }

  function submitDrafts(card, phones) {
    const state = states.get(card.id);
    const rows = phones.map(phone => state.drafts.get(phone)).filter(Boolean)
      .map(({ name, phone }) => ({ name, phone }));
    if (rows.length) return appendList(card, rows, '中台暂存名单', { submitting: true });
  }

  function appendList(card, rows, fileName, options = {}) {
    const state = states.get(card.id);
    const entry = {
      id: card.jd.jobId + '-' + (state.history.length + 1), fileName,
      time: options.rosterExample ? fixture.taskInfo[card.jd.jobId].timingStartTime : printTime(Date.now()),
      total: rows.length, success: 0, duplicates: 0, failures: [], batches: [], draft: !!options.draft
    };
    const accepted = [];
    if (card.jd.status === 'stopped') {
      const reason = '京东任务已结束，无法追加名单';
      entry.failures = rows.map(row => ({ ...row, reason }));
      entry.error = reason;
    } else {
      const valid = [];
      for (const row of rows) {
        if (!row.name || !validPhone.test(row.phone)) {
          entry.failures.push({ ...row, reason: !row.name ? '姓名为空' : '手机号格式有误' });
        } else if ((!options.submitting && state.drafts.has(row.phone)) || (options.draft && state.customers.has(row.phone))) {
          entry.duplicates++;
          entry.failures.push({ ...row, reason: '同一任务中该号码已存在' });
        } else if (options.draft) {
          state.drafts.set(row.phone, { ...row, importedAt: entry.time, group: '待提交', calls: [] });
          entry.success++;
        } else valid.push(row);
      }
      const account = fixture.accounts.find(item => item.id === card.jd.accountId);
      for (let index = 0; index < valid.length; index += batchLimit) {
        const customers = valid.slice(index, index + batchLimit);
        const response = mockAppend(state, {
          caller: 'demo-caller', sign: 'demo-sign-placeholder', tenantId: card.jd.tenantId,
          params: { userPin: account.userPin, jobId: Number(card.jd.jobId), customers, async: false, appendAction: 0 }
        });
        const counts = response.body.data;
        entry.batches.push(customers.length);
        if (!['10000', 'D3300'].includes(response.body.code) ||
            String(counts.jobId) !== card.jd.jobId || counts.total !== customers.length ||
            counts.total !== counts.successfulCount + counts.invalidCount ||
            counts.successfulCount !== response.accepted.length || counts.invalidList.length !== counts.invalidCount ||
            counts.duplicateList.length > counts.invalidCount) {
          entry.failures.push(...customers.map(row => ({ ...row, reason: '批次回执无法核对' })));
          continue;
        }
        for (const customer of response.accepted) {
          const record = { ...customer, importedAt: state.drafts.get(customer.phone)?.importedAt || entry.time,
            submittedAt: entry.time, sequence: state.customers.size + 1, execStatus: 'waiting',
            exampleCall: options.calls?.get(customer.phone) };
          state.drafts.delete(customer.phone);
          accepted.push(record);
          state.customers.set(record.phone, record);
        }
        entry.success += counts.successfulCount;
        entry.duplicates += counts.duplicateList.length;
        entry.failures.push(...counts.invalidList.map(row => ({ ...row, reason: row.errorMsg })));
      }
    }
    state.history.unshift(entry);
    updateCounts(state);
    if (options.rosterExample && accepted.length) simulateRosterResults(state, accepted);
    else {
      notify(state);
      if (accepted.length) scheduleCalls(state, accepted);
    }
    return entry;
  }

  function roster(card) {
    const state = states.get(card.id);
    const byPhone = new Map();
    for (const record of state.records.values()) {
      if (!byPhone.has(record.phone)) byPhone.set(record.phone, []);
      byPhone.get(record.phone).push(record);
    }
    const accepted = Array.from(state.customers.values(), customer => {
      const events = byPhone.get(customer.phone) || [];
      events.sort((a, b) => a.redialTimes - b.redialTimes || a.startTime.localeCompare(b.startTime));
      const calls = events.filter(event => event.group === '已呼叫');
      const latest = calls.at(-1);
      const result = latest || events.at(-1);
      return { ...customer, calls, latest, result, group: result?.group || '待呼叫' };
    });
    return [...state.drafts.values(), ...accepted];
  }

  const intentProfile = window.CallAnalytics.profile(fixture.intentGrades);

  // 模拟 job_getJobInfo 的已知字段。仅按当前任务已归并的话单生成快照，
  // 不读取 remoteRecords，补查前不会提前计入尚未收到的重拨。
  function mockJobInfo(state, connected) {
    const jd = state.card.jd;
    const info = fixture.taskInfo[jd.jobId] || {};
    const data = {
      ...info, jobName: jd.jobName, status: jd.status, jobType: jd.jobType,
      contextId: Number(jd.contextId),
      tenantId: Number(jd.tenantId), botId: Number(jd.botId), jobId: Number(jd.jobId),
      totalTaskNum: state.customers.size, CalledTaskNum: state.card.called, PendingTaskNum: state.card.pending,
      TotalConnectedNum: new Set(connected.map(call => call.phone)).size,
      totalCallTime: connected.reduce((sum, call) => sum + call.seconds, 0),
      callStatusStatistics: jd.status === 'stopped' && !state.card.filtered ? undefined :
        [jd.jobId === '81002' ? { item: '已拦截', count: state.card.filtered } : { name: '已拦截', value: state.card.filtered }]
    };
    if (connected.every(call => ['提前挂机', '会话结束'].includes(call.hangNode))) {
      data.hangupTaskNum = connected.filter(call => call.hangNode === '提前挂机').length;
      data.IntegersuccessTaskNum = connected.length - data.hangupTaskNum;
    }
    return data;
  }

  function taskDetail(card) {
    const state = states.get(card.id);
    const info = mockJobInfo(state, [...state.records.values()].filter(record => record.connected));
    const line = fixture.lines.find(row => row.lineId === String(info.lineId));
    return { ...info, lineName: line?.lineName };
  }

  const { percent } = window.CallAnalytics;

  function overview(card, levels = intentProfile.levels) {
    const state = states.get(card.id);
    const calls = [...state.records.values()].filter(record => record.group === '已呼叫');
    const connected = calls.filter(call => call.connected);
    const info = mockJobInfo(state, connected);
    const called = info.CalledTaskNum;
    const blocked = info.callStatusStatistics?.find(item => (item.name ?? item.item) === '已拦截');
    const filtered = blocked?.value ?? blocked?.count;
    const finished = info.hangupTaskNum + info.IntegersuccessTaskNum;
    const stats = {
      imported: state.customers.size, pending: info.PendingTaskNum, called, totalCalls: calls.length,
      answered: info.TotalConnectedNum, answerRate: percent(info.TotalConnectedNum, called),
      filtered: filtered ?? '—', filteredRate: filtered == null ? '—' : percent(filtered, state.customers.size),
      avgDuration: connected.length ? Math.round(info.totalCallTime / connected.length) : 0,
      hangupRate: finished > 0 ? percent(info.hangupTaskNum, finished) : '—'
    };

    return window.CallAnalytics.summarize({
      stats, customers: roster(card), connected, levels, profile: intentProfile, focusTags: fixture.focusTags
    });
  }

  function queryRow(jd, data) {
    return {
      tenantId: Number(jd.tenantId), botId: data.botId, jobId: data.jobId, execStatus: 'finished',
      customerName: data.userName, customerPhone: data.phone, customerPhoneStatus: String(data.callStatus),
      duration: String(data.callDuration), beginTime: data.startTime.replace(/ (\d\d)-(\d\d)-(\d\d)$/, ' $1:$2:$3'),
      sessionId: data.sid, redialTimes: data.redialTimes, turnedManual: false, hangupNode: data.hangNodeName, dialog: data.dialog,
      intentLabels: intentNames(data.intentLabels).map(intentName => ({
        intentName, intentType: fixture.intentGrades.includes(intentName) ? 'Component' : 'Normal'
      }))
    };
  }

  function buildQueryPages(state, limit) {
    const jd = state.card.jd;
    const rows = state.remoteRecords.map(data => queryRow(jd, data));
    const pageSize = jd.jobId === '81001' && rows.length === 2 ? 1 : limit;
    const pages = new Map();
    let cursor = 0;
    for (let offset = 0; offset < rows.length; offset += pageSize) {
      const next = cursor === 0 ? 101 : cursor + 1;
      pages.set(cursor, { next, rows: rows.slice(offset, offset + pageSize) });
      cursor = next;
    }
    pages.set(cursor, { next: cursor, rows: [] });
    return pages;
  }

  async function mockRollingQuery(state, request, pages) {
    await new Promise(resolve => setTimeout(resolve, 150));
    if (state.failNextQuery) {
      state.failNextQuery = false;
      return fixture.queryFailure;
    }
    const params = JSON.parse(request.params);
    const page = pages.get(params.startIndex);
    if (!page) return fixture.queryFailure;
    return {
      code: '10000', state: '1', message: '',
      data: { botId: params.botId, contextId: Number(state.card.jd.contextId),
        nextStartIndex: page.next, jobDetails: page.rows }
    };
  }

  function validatePage(state, rows) {
    const records = [];
    const pagePhones = new Map();
    for (const row of rows) {
      if (taskKey(row) !== taskKey(state.card.jd)) throw new Error('查询回包归属异常');
      const record = normalizeAttempt(state, {
        phone: row.customerPhone, sessionId: row.sessionId, statusCode: row.customerPhoneStatus,
        duration: row.duration, startTime: row.beginTime || row.latestCallTime, redialTimes: row.redialTimes,
        intentLabels: row.intentLabels, hangNodeName: row.hangupNode, dialog: row.dialog
      });
      if (!record) throw new Error('查询回包缺少有效会话明细');
      const priorPhone = pagePhones.get(record.sessionId) || state.records.get(record.sessionId)?.phone;
      if (priorPhone && priorPhone !== record.phone) throw new Error('查询回包存在冲突的会话归属');
      pagePhones.set(record.sessionId, record.phone);
      records.push(record);
    }
    return records;
  }

  async function reconcile(state) {
    const card = state.card;
    const jd = card.jd;
    const limit = 100;
    const pages = buildQueryPages(state, limit);
    let cursor = 0;
    while (true) {
      const response = await mockRollingQuery(state, {
        caller: 'demo-caller', sign: 'demo-sign-placeholder', tenantId: jd.tenantId,
        params: JSON.stringify({ botId: Number(jd.botId), jobId: Number(jd.jobId), noOutbound: 'false', startIndex: cursor, limit })
      }, pages);
      if (response.code !== '10000') throw new Error(response.message || '明细查询失败');
      const { jobDetails, nextStartIndex, botId } = response.data || {};
      if (String(botId) !== jd.botId || !Array.isArray(jobDetails) || jobDetails.length > limit) {
        throw new Error('查询回包不符合演示协议');
      }
      if (!jobDetails.length) break;
      if (!Number.isSafeInteger(nextStartIndex) || nextStartIndex <= cursor) throw new Error('续查游标无效');
      // 每页先整页校验，归并并刷新当前任务。后续页失败不回滚已收到的会话。
      const records = validatePage(state, jobDetails);
      const before = state.records.size;
      for (const record of records) mergeAttempt(state, record);
      if (state.records.size !== before) {
        updateCounts(state);
        notify(state);
      }
      cursor = nextStartIndex;
    }
    if (state.rosterExample && !card.pending && !state.pendingRuns && jd.status === 'running') {
      state.rosterExample = false;
      sendStatus(state, 'finished');
    }
  }

  const presetCards = bindPresetScenes();

  function records() {
    return Array.from(states.values()).flatMap(state =>
      Array.from(state.records.values()).filter(record => record.group === '已呼叫'));
  }

  // 仅供通话记录页预览。使用同一套首拨、重拨与次轮样例，不写入任务名单、进度或补查游标。
  const previewCalls = presetCards.flatMap(card => {
    const preview = { card, customers: new Set([fixture.customer.phone]) };
    return (fixture.attempts[card.jd.jobId] || []).map(sample => {
      const call = createCall(card.jd, fixture.customer, sample);
      return normalizeAttempt(preview, callbackValues(call));
    }).filter(Boolean).map(record => ({ ...record, preset: true }));
  });

  function recordsForList() {
    // 任一轮已有名单时，整组预览退出，避免展示尚未补回的重拨及尚未执行的另一轮。
    const live = records();
    return presetCards.some(card => states.get(card.id).customers.size > 0) ? live : previewCalls.concat(live);
  }

  window.JdYanxiDemo = {
    platform, accounts: fixture.accounts, botsFor, findTask, bindScene, statusLabel,
    cardForScene: sceneId => bindings.get(sceneId),
    parseList, appendList, roster, receiveStatus, receiveResult, overview, intentProfile, importExample,
    taskDetail, importRosterExample, submitDrafts, removeDrafts,
    history: card => states.get(card.id).history,
    records, recordsForList
  };
})();
