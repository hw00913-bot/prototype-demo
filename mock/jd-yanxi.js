/* 京东言犀 v0.4.0 的本地演示样例。 */
window.MockJdYanxi = {
  accounts: [
    { id: 'jd-demo', name: '京东演示账号', tenantId: '70101', userPin: 'demo-user' },
    { id: 'jd-other', name: '另一演示租户', tenantId: '70102', userPin: 'demo-other' }
  ],
  bots: [
    { id: '5101', name: '京东回访机器人', tenantId: '70101' },
    { id: '5102', name: '京东备用机器人', tenantId: '70101' },
    { id: '5201', name: '另一租户机器人', tenantId: '70102' }
  ],
  jobs: [
    { jobId: '81001', jobName: '冬季回访第一轮', tenantId: '70101', botId: '5101', contextId: '6201', status: 'waiting', jobType: 0 },
    { jobId: '81002', jobName: '冬季回访第二轮', tenantId: '70101', botId: '5101', contextId: '6201', status: 'waiting', jobType: 0 },
    { jobId: '81003', jobName: '已结束任务（演示）', tenantId: '70101', botId: '5101', contextId: '6201', status: 'stopped', jobType: 0 }
  ],
  // job_getJobInfo 只读参数与线路查询结果。任务运行状态和人数由本地事件驱动。
  lines: [
    { lineId: '7201', lineName: '回访专线一' },
    { lineId: '7202', lineName: '回访专线二' }
  ],
  taskInfo: {
    '81001': {
      createTime: '2026-12-10 09:20:00', description: '了解冬季购车计划，未接客户按策略重拨一次。',
      contextName: '冬季购车回访', startupMode: 'Timing', timingStartTime: '2026-12-10 10:00:00',
      dialTimeStyle: 'Workday', jobOfflineTimes: [
        { isOffline: false, timeBegin: '10:00', timeEnd: '12:00' },
        { isOffline: false, timeBegin: '14:00', timeEnd: '18:00' }
      ],
      lineId: 7201, concurrentNumber: 8, jobPhoneCalls: [{ innerPhoneNumber: '01000008101' }],
      isCallIntercept: true, jobCallIntercepts: [
        { type: 'call', isOpen: true, days: '1', maxNum: '3' },
        { type: 'connected', isOpen: true, days: '1', maxNum: '2' }
      ],
      blackListStatus: 1, jobBlackListGroups: [{ type: 1, blackListGroupName: '拒绝营销' }],
      redialStatus: 1, redialReason: 'Missed', redialTimes: 1, redialInterval: 5, sendSmsStatus: 0
    },
    '81002': {
      createTime: '2026-12-10 09:35:00', description: '单独跟进试驾及到店意愿，保留第一轮结果。',
      contextName: '冬季购车回访', startupMode: 'Timing', timingStartTime: '2026-12-10 11:00:00',
      dialTimeStyle: 'Simple', jobOfflineTimes: [{ isOffline: false, timeBegin: '11:00', timeEnd: '17:30' }],
      lineId: 7202, concurrentNumber: 5, jobPhoneCalls: [{ innerPhoneNumber: '01000008102' }],
      isCallIntercept: true, jobCallIntercepts: [{ type: 'call', isOpen: true, days: '1', maxNum: '3' }],
      blackListStatus: 1, jobBlackListGroups: [{ type: 1, blackListGroupName: '拒绝营销' }],
      redialStatus: 0, sendSmsStatus: 0
    },
    '81003': {
      createTime: '2026-12-09 16:30:00', description: '历史任务，仅供查询原名单与通话。',
      contextName: '冬季购车回访', startupMode: 'Manual', dialTimeStyle: 'Free',
      lineId: 7201, concurrentNumber: 3, jobPhoneCalls: [{ innerPhoneNumber: '01000008101' }],
      isCallIntercept: false, blackListStatus: 0, redialStatus: 0, sendSmsStatus: 0
    }
  },
  prelinkedScenes: [
    {
      accountId: 'jd-demo', botId: '5101', jobId: '81001',
      scene: { name: '京东首轮 81001', code: 'JD-DEMO-81001', category: '回访', tenant: '超级管理组', updateTime: '2026-12-10 09:55:00' }
    },
    {
      accountId: 'jd-demo', botId: '5101', jobId: '81002',
      scene: { name: '京东次轮 81002', code: 'JD-DEMO-81002', category: '回访', tenant: '超级管理组', updateTime: '2026-12-10 09:55:00' }
    }
  ],
  customer: { name: '演示客户A', phone: '13800000001' },
  // 名单分类示例单独加载。两位排队客户的结果只在补查后可见。
  rosterSamples: [
    { name: '林女士', callStatus: 1, execStatus: 'waiting', next: 5 },
    { name: '陈先生', callStatus: 1, execStatus: 'ready', next: 9 },
    { name: '赵女士', callStatus: 5, callDuration: 48, intentLabels: '高意向,试驾安排', hangNodeName: '会话结束' },
    { name: '王先生', callStatus: 9 },
    { name: '刘女士', callStatus: 5, callDuration: 32, intentLabels: '有意向,车型价格', hangNodeName: '提前挂机' },
    { name: '张先生', callStatus: 1015 },
    { name: '杨女士', callStatus: 1018 },
    { name: '马先生', callStatus: 1011 },
    { name: '徐女士', callStatus: 1016 },
    { name: '周先生', callStatus: 1013 }
  ],
  // 话术 6201 的本地演示字典。京东返回的话术标签没有统一的中台等级。
  intentGrades: ['高意向', '有意向', '无意向', '忙碌', '无效', '助理'],
  focusTags: ['车型价格', '置换补贴', '试驾安排', '续航里程', '分期方案', '到店路线', '交付时间', '安全配置', '保养费用', '车身颜色', '充电方式', '空间表现'],
  // 只有显式导入示例名单时才加入 B～L，模板客户 A 仍沿用下方的两轮通话。
  exampleCalls: [
    { callDuration: 68, intentLabels: '高意向,车型价格,置换补贴,试驾安排,到店路线' },
    { callDuration: 34, intentLabels: '有意向,车型价格,续航里程,充电方式' },
    { callDuration: 15, intentLabels: '无意向,保养费用,分期方案', hangNodeName: '提前挂机' },
    { callDuration: 98, intentLabels: '高意向,车型价格,置换补贴,试驾安排,交付时间' },
    { callDuration: 4, intentLabels: '忙碌', hangNodeName: '提前挂机' },
    { callDuration: 52, intentLabels: '有意向,车型价格,置换补贴,安全配置' },
    { callDuration: 8, intentLabels: '助理' },
    { callDuration: 0 },
    { callDuration: 27, intentLabels: '有意向,分期方案,车身颜色,空间表现' },
    { callDuration: 74, intentLabels: '高意向,续航里程,车型价格,交付时间,试驾安排' },
    { callDuration: 6, intentLabels: '无效' }
  ],
  attempts: {
    '81001': [
      { sid: 'demo-81001-01', callStatus: 9, callDuration: 0, redialTimes: 0, startTime: '2026-12-10 10-00-00' },
      { sid: 'demo-81001-02', callStatus: 5, callDuration: 42, redialTimes: 1, startTime: '2026-12-10 10-05-00',
        intentLabels: '有意向,车型价格,置换补贴', hangNodeName: '会话结束',
        dialog: [
          { role: '机器人', text: '您好，这里是东风日产特许经销店，看到您之前关注过我们的车型，想跟您做个简短回访，现在方便吗？' },
          { role: '客户', text: '方便，我上周看过轩逸，主要想了解一下价格和置换补贴。' },
          { role: '机器人', text: '好的。轩逸目前有限时优惠，置换用户还能叠加厂家补贴，最高八千元，购车款里直接抵扣。' },
          { role: '客户', text: '补贴申请麻烦吗？' },
          { role: '机器人', text: '不麻烦，到店后由销售顾问协助您准备材料，当天就能提交审核。帮您登记一个意向，稍后安排顾问联系您好吗？' },
          { role: '客户', text: '行，下午联系我吧。' },
          { role: '机器人', text: '好的，已为您登记下午回访，感谢接听，再见。' }
        ] }
    ],
    '81002': [
      { sid: 'demo-81002-01', callStatus: 5, callDuration: 35, redialTimes: 0, startTime: '2026-12-10 11-00-00',
        intentLabels: '高意向,试驾安排,到店路线', hangNodeName: '会话结束',
        dialog: [
          { role: '机器人', text: '您好，这里是东风日产门店，冬季试驾季正在预约中，想帮您安排一次试驾，您本周方便到店吗？' },
          { role: '客户', text: '周六下午有空，你们店怎么走？' },
          { role: '机器人', text: '门店在滨港路与通达大道交叉口，导航搜“东风日产滨港店”即可，到店报手机号有专人接待。' },
          { role: '客户', text: '试驾大概多长时间？' },
          { role: '机器人', text: '全程约四十分钟，含路线讲解和实际道路体验。已为您预约周六下午两点，稍后会把地址和预约码发到您手机。' },
          { role: '客户', text: '好，那我周六过去。' },
          { role: '机器人', text: '好的，期待您的到来，再见。' }
        ] }
    ]
  },
  closedCustomer: { name: '历史演示客户', phone: '13800000003' },
  closedAttempt: { sid: 'demo-81003-01', callStatus: 5, callDuration: 21, redialTimes: 0, startTime: '2026-12-10 09-05-00',
    dialog: [
      { role: '机器人', text: '您好，这里是东风日产门店，之前您咨询过的车型现在有优惠，方便跟您同步一下吗？' },
      { role: '客户', text: '最近不考虑了，先这样。' },
      { role: '机器人', text: '好的，那不打扰您，后续有活动再联系您，再见。' }
    ] },
  queryFailure: { code: 'D002', state: '0', message: '模拟查询失败' },
  statusByPhone: {
    5: '已接通', 9: '无人接听', 8: '占线', 7: '关机', 11: '停机', 12: '拒接',
    6: '空号', 4: '无法接通', 1012: '主叫欠费'
  },
  filteredByCode: { 1011: '呼出拦截', 1015: '黑名单', 1018: '防骚扰拦截' },
  failedByCode: { 1013: '外呼失败', 1014: '并发呼损', 1016: '无可用线路', 1017: '呼叫受限' },
  status: {
    waiting: { code: 7, label: '队列中' },
    running: { code: 2, label: '执行中' },
    paused: { code: 3, label: '暂停中' },
    finished: { code: 5, label: '已完成' },
    stopped: { code: 4, label: '已结束' }
  }
};
