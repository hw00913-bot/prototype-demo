/* 京东特有的字段、操作和逐通明细，名单交互与阿里共用。 */
window.createJdTaskView = function (card, actions, helpers) {
  'use strict';
  const { escapeHtml: esc, maskJdPhone: mask, renderJdSync, viewJdCustomer, showImportModal } = actions;
  const { selected, cell, withId, badge, action, waitText, modal } = helpers;
  const api = window.JdYanxiDemo;
  const jd = card.jd;
  const lineText = d => withId(d.lineName, d.lineId);

  function taskDetail() {
    const d = api.taskDetail(card);
    const row = (label, value, wide = false) =>
      '<div class="task-detail-row' + (wide ? ' jd-wide' : '') + '"><div class="task-detail-label">' + label +
      '</div><div class="task-detail-value">' + cell(value) + '</div></div>';
    const startup = { Manual: '手动启动', Timing: '定时启动', Repeat: '循环启动' }[d.startupMode] || d.startupMode;
    const style = { Simple: '每天', Workday: '工作日', Custom: '自定义', Free: '不限时段' }[d.dialTimeStyle];
    const periods = (d.jobOfflineTimes || []).map(t => [t.date || t.weekday, t.isOffline ? '禁拨' : '', t.timeBegin + '–' + t.timeEnd].filter(Boolean).join(' '));
    const rules = (d.jobCallIntercepts || []).filter(r => r.isOpen).map(r =>
      r.days + ' 天内' + ({ call: '外呼', connected: '接听' }[r.type] || r.type) + '最多 ' + r.maxNum + ' 次');
    const blacklist = (d.jobBlackListGroups || []).map(g => g.blackListGroupName).filter(Boolean);
    const numbers = (d.jobPhoneCalls || []).map(p => mask(p.innerPhoneNumber)).join('、');
    const reasons = { Missed: '无人接听', Busy: '占线', Closed: '关机', Reject: '拒接', NeedRedial: '标签要求重拨' };
    const redial = (d.redialReason || '').split('|').map(s => reasons[s] || s).join('、');
    const mode = [startup, d.startupMode === 'Manual' ? '' : d.timingStartTime].filter(Boolean).join(' · ');
    const progress = d.totalTaskNum ? (100 * d.CalledTaskNum / d.totalTaskNum) : 0;
    return '<div class="task-detail-section jd-task-fields">' +
      '<div class="task-detail-row jd-wide jd-progress"><div class="task-detail-label">外呼进度</div>' +
      '<div class="task-detail-value"><strong>' + d.CalledTaskNum + ' / ' + d.totalTaskNum +
      '</strong><progress max="100" value="' + progress + '" aria-label="已呼叫占京东接收人数比例"></progress>' +
      '<span>待呼叫 ' + card.pending + '　已过滤 ' + card.filtered + '　呼叫失败 ' + card.failed +
      (card.draft ? '　待提交 ' + card.draft : '') + '</span></div>' +
      '<div class="jd-overview-actions">' + renderJdSync(card) + '</div></div>' +
      row('创建日期', d.createTime) + row('话术名称', withId(d.contextName, d.contextId)) +
      row('京东任务 ID', d.jobId) + row('任务名称', d.jobName) +
      row('关联场景', jd.sceneName) + row('京东原始状态', api.statusLabel(d.status)) +
      row('京东演示账号', withId(jd.accountName, d.tenantId)) + row('京东机器人', withId(jd.botName, d.botId)) +
      row('任务类型', { 0: '测试任务', 1: '正式任务' }[d.jobType]) + row('任务描述', d.description) +
      row('启动方式', mode) + row('拨打时间段', [style, periods.join('、')].filter(Boolean).join(' ')) +
      row('外呼通道', lineText(d)) + row('线路并发数', d.concurrentNumber) +
      row('外显号码', numbers) + row('挂机短信', { 0: '关闭', 1: '普通', 2: '高级' }[d.sendSmsStatus]) +
      row('风控策略', d.isCallIntercept === false ? '关闭' : rules.join('，'), true) +
      row('黑名单设置', d.blackListStatus === 0 ? '关闭' : blacklist.join('、'), true) +
      row('自动重拨设置', d.redialStatus === 0 ? '关闭' : d.redialStatus === 1 ?
        redial + '，最多重拨 ' + d.redialTimes + ' 次，间隔 ' + d.redialInterval + ' 分钟' : null, true) +
      '</div><p class="jd-task-note">话术、拨打策略和任务启停由京东言犀后台管理。外呼进度按已呼叫客户数与京东接收人数计算，重拨不重复计人。</p>';
  }

  // 页面单元格和 CSV 使用同一组原始取值列，导出中不写入操作按钮或完整号码。
  function columns(tab) {
    const line = lineText(api.taskDetail(card));
    const number = ['用户号码', r => mask(r.phone)];
    const name = ['客户姓名', r => r.name];
    const submitted = ['号码提交时间', r => r.submittedAt];
    const count = ['已拨打次数', r => r.calls.length];
    const channel = ['外呼通道', () => line];
    const result = ['最终外呼结果', r => r.latest.status, r => badge(r.latest.connected ? '已呼叫' : '未接通', r.latest.status)];
    const records = ['操作', null, () => action('records', '通话记录', 'jd-row-action')];
    if (tab === '待呼叫') return [number, name, submitted, count,
      ['等待呼叫时长', r => waitText(r.submittedAt, r.waitAsOf)], ['正在排队通道', () => line],
      ['执行状态', r => ({ ready: '待呼叫', waiting: '队列中', running: '呼叫中' }[r.execStatus] || '待呼叫')]];
    if (tab === '已呼叫') return [number, name, submitted,
      ['已拨打次数', count[1], r => action('attempts', r.calls.length + ' 次', 'jd-row-action')],
      result, channel, ['最终外呼时间', r => r.latest.startTime], ['通话时长', r => r.latest.duration],
      ['话术标签', r => r.latest.tags.join('、')], ['最后通话节点', r => r.latest.hangNode], records];
    if (tab === '已过滤' || tab === '呼叫失败') {
      const reason = tab === '已过滤' ? '过滤' : '失败';
      return [number, name, submitted, ['已拨打次数', count[1]], [reason + '原因', r => r.result.status],
        ['京东状态码', r => r.result.code], [reason + '时间', r => r.result.startTime]];
    }
    return [
      ['客户姓名', name[1], r => (r.group === '待提交' ?
        '<input class="jd-pick" type="checkbox" aria-label="选择' + esc(r.name) + '"' +
        (selected.has(r.phone) ? ' checked' : '') + '> ' : '') + cell(r.name)],
      number, ['号码分配时间', r => r.importedAt], count,
      ['最近一次结果', r => r.result?.status || r.group,
        r => badge(r.latest && !r.latest.connected ? '未接通' : r.group, r.result?.status || r.group)],
      ['最近拨打时间', r => r.latest?.startTime], ['提交状态', r => r.group === '待提交' ? '已等待 ' + waitText(r.importedAt) : '已提交'],
      ['操作', null, r => r.latest ? records[2]() : r.group === '待提交' ?
        action('remove', '移除', 'jd-row-action jd-remove') : action('locate', r.group === '待呼叫' ? '排队详情' : '查看原因', 'jd-row-action')]
    ];
  }

  function renderToolbar(tab, matches) {
    const actions = [];
    const primary = 'btn btn-primary';
    if (tab === '已分配') {
      if (!card.assigned && jd.status !== 'stopped') actions.push(action('example', '导入分类示例（10 人）'));
      actions.push(action('upload', '手动导入', primary));
      if (card.draft) {
        actions.push(action('submit', '提交京东', 'btn btn-default', !selected.size || jd.status === 'stopped'));
        actions.push(action('removeMany', '批量移除', 'btn btn-default', !selected.size));
      }
    } else {
      if (tab === '待呼叫' || tab === '已呼叫') actions.push(renderJdSync(card));
      if (tab !== '待呼叫') actions.push(action('export', '导出', tab === '已呼叫' ? 'btn btn-default' : primary, !matches.length));
    }
    const hint = {
      '已分配': card.draft ? '，待提交 ' + card.draft + ' 人' : card.assigned ? '，仅未提交的号码可移除' : '，可导入示例查看各类名单',
      '待呼叫': '，已交京东排队，无法在中台单独终止',
      '已呼叫': '，点击拨打次数查看逐通明细',
      '已过滤': '，已拦截的号码不计入通话',
      '呼叫失败': '，名单校验失败请查看导入记录'
    }[tab];
    return '<div class="scene-detail-summary"><span>共 ' + matches.length + ' 个外呼号码' + hint + '</span>' +
      '<div class="scene-detail-actions">' + actions.join('') + '</div></div>';
  }

  function attempts(row) {
    const headings = ['拨打轮次', '拨打时间', '外呼结果', '通话时长', '最后通话节点', '话术标签', '会话 ID'];
    const body = row.calls.slice().reverse().map(call => [
      call.redialTimes === 0 ? '首拨' : '重拨 ' + call.redialTimes, call.startTime, call.status,
      call.duration, call.hangNode, call.tags.join('、'), call.sessionId
    ].map(value => '<td>' + cell(value) + '</td>').join(''));
    modal('通话记录 · ' + mask(row.phone) + ' · 京东任务 ' + jd.jobId,
      '<div class="scene-detail-table-wrap"><table class="scene-detail-table"><thead><tr>' +
      headings.map(label => '<th>' + label + '</th>').join('') + '</tr></thead><tbody><tr>' +
      body.join('</tr><tr>') + '</tr></tbody></table></div>');
  }

  function handle(command, row) {
    switch (command) {
      case 'example':
        if (api.importRosterExample(card)) showToast('已导入 10 位演示客户，可在各名单查看结果', 'success');
        break;
      case 'upload': showImportModal(); break;
      case 'submit': {
        const phones = [...selected];
        selected.clear();
        const receipt = api.submitDrafts(card, phones);
        if (receipt) showToast(receipt.error || '京东接收 ' + receipt.success + ' 人', receipt.error ? 'warning' : 'success');
        break;
      }
      case 'remove':
      case 'removeMany': {
        const phones = row ? [row.phone] : [...selected];
        modal('移除待提交号码', '确认移除 ' + phones.length + ' 位尚未提交京东的客户？已提交的名单不受影响。', () => {
          phones.forEach(phone => selected.delete(phone));
          const removed = api.removeDrafts(card, phones);
          showToast('已移除 ' + removed + ' 人', 'success');
        });
        break;
      }
      case 'attempts': attempts(row); break;
      case 'records': viewJdCustomer(row.phone); break;
    }
  }

  return { taskDetail, columns, renderToolbar, handle };
};
