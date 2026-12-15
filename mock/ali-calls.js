// 仅从说明文档的演示入口打开时预置关联，常规首页保留手动关联流程。
if (['ali-task', 'ali-overview'].includes(new URLSearchParams(location.search).get('view'))) {
  window.MockSceneRows.push({
    id: Math.max(0, ...window.MockSceneRows.map(scene => scene.id)) + 1,
    name: '阿里试驾邀约', code: 'ALI-VISIT', sceneId: window.MockAliTaskId, category: '回访',
    tenant: '超级管理组', platform: '阿里 AI 外呼', importMode: '手动导入', updateTime: '2026-12-15 09:00:00'
  });
}

// 分类数据只在显式选择示例时使用，不改变手动导入的行序与回执。
window.MockAliExamples = {
  grades: ['高意向', '有意向', '无意向', '忙碌', '无效', '助理'],
  intentMap: { '预约试驾': '高意向', '了解车型': '有意向', '暂无需求': '无意向', '稍后联系': '忙碌' },
  topics: ['试驾安排', '车型价格', '到店路线', '补贴政策', '分期方案', '交付时间', '保养费用', '安全配置', '续航里程', '车身颜色', '空间表现', '置换补贴'],
  overview: [
    [30, '预约试驾', '试驾安排、到店路线'], [42, '了解车型', '车型价格、置换补贴'],
    [0, 'NO_ANSWER'], [65, '了解车型', '车型价格、分期方案'], [5, '稍后联系', '交付时间'],
    [98, '预约试驾', '试驾安排、补贴政策、车型价格'], [10, '暂无需求', '保养费用'],
    [0, 'USER_BUSY'], [22, '了解车型', '续航里程、空间表现'], [16, '了解车型', '安全配置、车身颜色'],
    [37, '预约试驾', '到店路线、试驾安排'], [0, 'NO_ANSWER']
  ],
  roster: [
    [30, '预约试驾', '试驾安排'], [0, 'NO_ANSWER'], [0, 'USER_BUSY'],
    [18, '了解车型', '车型价格'], [46, '预约试驾', '试驾安排、到店路线'],
    [null, '黑名单拦截'], [null, '防骚扰拦截'], [null, '频次拦截'],
    [null, '账户停机'], [null, '无可用线路']
  ]
};

// 仅模拟 AICCS 的通信智能体接口和消息。已完成明细独立于中台收到的记录，供漏收时补查。
window.createAliCallMock = function (taskId) {
  'use strict';
  const details = new Map();
  const completed = [];
  const statuses = new Map();
  let batchId = 0;
  let running = false;
  let realStartTime;
  const ok = Data => ({ Success: true, Code: 'OK', Data });
  const reject = Message => ({ Success: false, Message });
  const time = ms => new Date(ms + 8 * 3600000).toISOString().slice(0, 19).replace('T', ' ');

  function importTaskNumberDatas(request) {
    const list = request.PhoneNumberList;
    if (request.TaskId !== taskId || request.DataType !== 'JSON' || !Array.isArray(list) ||
        !list.length || list.length > 1000) return reject('任务或名单不符合导入条件');
    batchId++;
    list.forEach((_, i) => statuses.set('ALI-D-' + batchId + '-' + (i + 1), running ? 1 : 0));
    return ok(batchId);
  }

  function setRunning(request, start) {
    if (request.TaskId !== taskId || running === start) return reject('任务状态已变化');
    running = start;
    if (start) {
      realStartTime = Date.now();
      statuses.forEach((status, id) => { if (status === 0) statuses.set(id, 1); });
    }
    return ok(true);
  }

  function cancelAiCallDetails({ TaskId, DetailIdList }) {
    if (TaskId !== taskId || !DetailIdList.length) return reject('请选择当前任务的待取消明细');
    const FailedDetails = {};
    for (const id of DetailIdList) {
      if (statuses.get(id) !== 0) FailedDetails[id] = '已经入队或处理，无法取消';
      else statuses.delete(id);
    }
    const FailedCount = Object.keys(FailedDetails).length;
    const SucceedCount = DetailIdList.length - FailedCount;
    return ok({ FailedDetails, FailedCount, SucceedCount,
      ResultCode: !FailedCount ? 'ALL_SUCCEED' : SucceedCount ? 'PART_FAILED' : 'ALL_FAILED' });
  }

  function queryAiCallTaskDetail() {
    return ok({
      TaskId: taskId, TaskName: '试驾邀约（阿里演示）', ApplicationName: '门店客户回访',
      ApplicationCode: 'ALI-STORE', AgentName: '试驾邀约智能体', AgentId: 'AGENT-01',
      StartType: 'IMMEDIATE', RealStartTime: realStartTime, ConcurrentCount: 5,
      CallDays: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
      CallTimes: [{ StartTime: '09:00:00', EndTime: '12:00:00' }, { StartTime: '14:00:00', EndTime: '18:00:00' }],
      PhoneType: 0, CallerNumber: '01000008201', LineEncoding: 'ALI-LINE-01',
      RetryEnable: false, CallExpireType: 0
    });
  }

  function queryAiCallTaskPage() {
    return ok({ List: [{ TaskId: taskId, Status: running ? 1 : 2,
      CreateTime: Date.parse('2026-12-02T09:00:00+08:00'), TotalCount: statuses.size,
      TotalCallCount: completed.length }] });
  }

  // 以批次和行号生成唯一标识，同号或相同 outId 的两次主动提交也能分别追溯。
  function execute(batch, index) {
    if (!running || batch.TaskId !== taskId) return;
    const input = batch.PhoneNumberList[index];
    const suffix = batch.id + '-' + (index + 1);
    const detailId = 'ALI-D-' + suffix;
    if (!input || statuses.get(detailId) !== 1) return;
    const sample = batch.example && window.MockAliExamples[batch.example][index];
    if (sample && sample[0] === null) {
      statuses.set(detailId, 5);
      return { failure: { TaskId: taskId, DetailId: detailId, BatchId: String(batch.id),
        Status: 5, FailedReason: sample[1], CallingTime: Date.now() } };
    }
    statuses.set(detailId, 4);
    const ids = { taskId, detailId, batchId: String(batch.id), callId: 'ALI-C-' + suffix, outId: input.outId };
    const result = sample ? (sample[0] ? 'ANSWERED' : sample[1]) : ['ANSWERED', 'NO_ANSWER', 'USER_BUSY', 'ANSWERED'][index % 4];
    const answered = result === 'ANSWERED';
    const intent = sample ? sample[1] : index % 4 === 0 ? '预约试驾' : '了解车型';
    const appointment = intent === '预约试驾';
    const duration = sample ? sample[0] : answered ? (appointment ? 30 : 18) : 0;
    // 加速演示只压缩等待时间。呼叫开始不早于提交，结束时刻按模拟振铃和通话时长推算。
    const start = Date.now();
    const end = start + (answered ? (duration + 5) : result === 'NO_ANSWER' ? 20 : 6) * 1000;
    const report = {
      ...ids, callee: input.calleeNumber.trim(), smartStatusCode: result, duration,
      hangupDirection: answered ? (index % 3 === 1 ? '用户' : '机器') : '',
      originateTime: time(start), startTime: answered ? time(start + 5000) : '',
      endTime: answered ? time(end) : '', statusCode: answered ? '200010' : '',
      statusMsg: { ANSWERED: '通话正常结束', NO_ANSWER: '无人接听', USER_BUSY: '被叫忙' }[result]
    };
    const note = answered ? {
      ...ids, majorIntent: intent,
      outputTags: { ...(appointment ? { 到店时间: '周六下午' } : {}),
        关注点: sample ? sample[2] : appointment ? '试驾安排' : '车型价格' },
      conversationRecord: JSON.stringify([
        { role: 'assistant', content: '您好，您周末方便到店试驾吗？' },
        { role: 'user', content: appointment ? '周六下午可以，请发我门店地址。' :
          intent === '稍后联系' ? '现在有点忙，晚点再联系。' : intent === '暂无需求' ? '最近没有购车计划。' :
          '想先了解一下' + (sample ? sample[2] : '车型价格') + '。' }
      ])
    } : null;
    completed.push({
      TaskId: taskId, BatchId: ids.batchId, DetailId: detailId, CallId: ids.callId,
      OutId: input.outId, CalledNumber: report.callee, Status: 4
    });
    details.set(detailId, {
      TaskId: taskId, DetailId: detailId, CallId: ids.callId, OutId: input.outId,
      CalledPhone: report.callee, CallResult: result, StatusCode: report.statusCode, StatusMsg: report.statusMsg,
      StartCallTime: start, PickUpTime: answered ? start + 5000 : undefined,
      ReleaseTime: end, Duration: duration, ConversationRecord: note?.conversationRecord,
      MajorIntent: note?.majorIntent, OutputTags: Object.entries(note?.outputTags || {}).map(
        ([OutputTagName, OutputTagValue]) => ({ OutputTagName, OutputTagValue })
      )
    });
    // 分类示例第 4 条只进入已完成明细，用于验证后台可自动找回漏收的回执。
    return { report, note, omitReceipt: batch.example === 'roster' && index === 3 };
  }

  function queryAiCallDetailPage({ TaskId, Status, PageNo, PageSize }) {
    if (TaskId !== taskId || Status !== 1) return reject('当前模拟仅查询已完成的明细');
    const offset = (PageNo - 1) * PageSize;
    return ok({ PageNo, PageSize, List: completed.slice(offset, offset + PageSize) });
  }

  function queryConversationDetailInfoNew({ TaskId, DetailId, CallId }) {
    const detail = details.get(DetailId);
    return TaskId === taskId && detail && detail.CallId === CallId ? ok(detail) : reject('未匹配到本次通话');
  }

  return {
    importTaskNumberDatas, cancelAiCallDetails, queryAiCallTaskDetail, queryAiCallTaskPage,
    status: id => statuses.get(id), startAiCallTask: request => setRunning(request, true),
    stopAiCallTask: request => setRunning(request, false),
    execute, queryAiCallDetailPage, queryConversationDetailInfoNew
  };
};
