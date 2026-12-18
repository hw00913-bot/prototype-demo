// AICCS 通信智能体任务演示。任务与名单仅存在于当前页面会话内。
(function () {
  'use strict';
  const platform = '阿里 AI 外呼';
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  let batchId = 0;

  function findByTaskId(taskId) {
    return MockSceneList.find(task => task.ali && task.ali.TaskId === taskId);
  }

  function dialog(title, body) {
    const box = document.createElement('dialog');
    box.className = 'ali-task-dialog';
    box.innerHTML = '<h2></h2>' + body + '<p role="alert"></p><button class="btn btn-default" type="button">关闭</button>';
    box.querySelector('h2').textContent = title;
    box.lastElementChild.onclick = () => box.close();
    box.onclose = () => box.remove();
    document.body.append(box);
    box.showModal();
    return box;
  }

  function create() {
    const box = dialog('创建阿里 AI 外呼任务',
      '<form><label>任务名称<input name="taskName" required></label>' +
      '<label>启动方式<select name="startType"><option value="IMMEDIATE">立即启动</option><option value="SCHEDULE">定时启动</option></select></label>' +
      '<label hidden>启动时间<input name="scheduled" type="datetime-local"></label>' +
      '<fieldset><legend>可呼叫日</legend>' + days.map((day, i) =>
        '<label><input type="checkbox" name="day" value="' + day + '" checked>周' + '一二三四五六日'[i] + '</label>').join('') +
      '</fieldset><label>呼叫开始时间<input type="time" name="from" value="09:00" required></label>' +
      '<label>呼叫结束时间<input type="time" name="to" value="18:00" required></label>' +
      '<button class="btn btn-primary">创建任务</button></form>');
    const form = box.querySelector('form');
    form.startType.onchange = () => {
      form.scheduled.required = form.startType.value === 'SCHEDULE';
      form.scheduled.parentElement.hidden = !form.scheduled.required;
    };
    form.onsubmit = event => {
      event.preventDefault();
      const request = { TaskName: form.taskName.value.trim(), StartType: form.startType.value,
        CallDay: new FormData(form).getAll('day'),
        CallTime: [JSON.stringify({ startTime: form.from.value + ':00', endTime: form.to.value + ':00' })] };
      const error = box.querySelector('[role=alert]');
      if (!request.TaskName || MockSceneList.some(t => t.ali && t.name === request.TaskName)) {
        error.textContent = '请填写当前演示账号下唯一的任务名称'; return;
      }
      if (!request.CallDay.length || form.from.value >= form.to.value) {
        error.textContent = '请选择可呼叫日，并确保结束时间晚于开始时间'; return;
      }
      if (request.StartType === 'SCHEDULE') {
        request.TaskStartTime = new Date(form.scheduled.value).getTime();
        if (!(request.TaskStartTime > Date.now())) { error.textContent = '请选择未来的启动时间'; return; }
      }
      const id = Math.max(...MockSceneList.map(t => t.id)) + 1;
      const task = { id, name: request.TaskName, platform, source: '手动导入', assigned: 0, pending: 0, called: 0,
        taskStatusCode: request.TaskStartTime ? 1 : 2,
        ali: { TaskId: 'ALI-DEMO-T' + id, request, batches: [] } };
      MockSceneList.unshift(task);
      if (task.taskStatusCode === 1) schedule(task);
      box.close();
      window.Nav.navigateTo('scene-list','scene-list');
      manage(id);
    };
  }

  function schedule(task) {
    if (task.taskStatusCode !== 1) return;
    const delay = task.ali.request.TaskStartTime - Date.now();
    if (delay > 0) { setTimeout(() => schedule(task), Math.min(delay, 2147483647)); return; }
    task.taskStatusCode = 2;
    refresh(task);
  }

  function refresh(task) {
    window.Pages['scene-list'].refreshCards();
    window.Pages['sys-scene'].refreshSceneTable();
    const active = document.querySelector('dialog[open][data-ali-task="' + task.id + '"]');
    if (active) active.updateStatus();
  }

  function manage(id) {
    const task = MockSceneList.find(t => t.id === id && t.ali);
    if (!task) return;
    const box = dialog(task.name, '<p class="ali-meta" role="status"></p><p class="ali-start"></p><p class="ali-scenes"></p>' +
      '<button class="btn btn-default" data-toggle></button>' +
      '<form><label>导入被叫名单（JSON 数组）<textarea required rows="5" placeholder=\'[{"calleeNumber":"13800000001","outId":"visit-01"}]\'></textarea></label>' +
      '<button class="btn btn-primary">导入名单</button></form><p class="ali-receipt" role="status"></p>');
    box.dataset.aliTask = task.id;
    const plannedStart = task.ali.request.TaskStartTime;
    box.querySelector('.ali-start').textContent = plannedStart
      ? '计划启动时间：' + window.formatDateTime(new Date(plannedStart))
      : '启动方式：立即启动';
    const scenes = window.Pages['sys-scene'].getAliSceneNames(task.ali.TaskId);
    box.querySelector('.ali-scenes').textContent = '关联业务场景：' + (scenes.join('、') || '未关联');
    const button = box.querySelector('[data-toggle]');
    box.updateStatus = () => {
      const status = {1:'等待定时启动',2:'进行中',3:'已暂停'}[task.taskStatusCode];
      box.querySelector('.ali-meta').textContent = '任务 ID ' + task.ali.TaskId + ' · ' + status + ' · 已导入 ' + task.assigned + ' 条';
      button.disabled = task.taskStatusCode === 1;
      button.textContent = task.taskStatusCode === 2 ? '暂停任务' : '启动任务';
      const last = task.ali.batches.at(-1);
      if (last) box.querySelector('.ali-receipt').textContent = '最近批次 ' + last.id + '，已导入 ' + last.PhoneNumberList.length + ' 条';
    };
    button.onclick = () => {
      if (![2,3].includes(task.taskStatusCode)) return;
      task.taskStatusCode = task.taskStatusCode === 2 ? 3 : 2;
      refresh(task);
    };
    box.querySelector('form').onsubmit = event => {
      event.preventDefault();
      const input = box.querySelector('textarea');
      const error = box.querySelector('[role=alert]');
      let list;
      try { list = JSON.parse(input.value); } catch { error.textContent = '名单 JSON 格式有误'; return; }
      if (!Array.isArray(list) || !list.length || list.length > 1000) {
        error.textContent = '每批请提交 1 至 1000 条记录'; return;
      }
      const bad = list.findIndex(r => !r || typeof r.calleeNumber !== 'string' || !r.calleeNumber.trim() ||
        (r.outId != null && (typeof r.outId !== 'string' || Array.from(r.outId).length > 128)));
      if (bad !== -1) { error.textContent = '第 ' + (bad + 1) + ' 条请检查被叫号码及业务流水号（最多 128 字符）'; return; }
      task.ali.batches.push({ id: ++batchId, TaskId: task.ali.TaskId, DataType: 'JSON', PhoneNumberList: list });
      task.assigned += list.length;
      task.pending += list.length;
      input.value = '';
      error.textContent = '';
      refresh(task);
    };
    box.updateStatus();
  }
  window.AliTasks = { create, manage, findByTaskId };
})();
