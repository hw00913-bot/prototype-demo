/* 阿里 AICCS 展示字段。计数按中台当前会话计算，配置来自独立的模拟返回。 */
window.createAliTaskView = function (card, actions, helpers) {
  'use strict';
  const { escapeHtml: esc, maskJdPhone: mask, originSceneId } = actions;
  const { selected, cell, withId, badge, action, waitText, modal } = helpers;
  const api = window.AliTasks;
  const primary = 'btn btn-primary';
  const link = 'jd-row-action';
  const dates = { MONDAY:'周一', TUESDAY:'周二', WEDNESDAY:'周三', THURSDAY:'周四', FRIDAY:'周五', SATURDAY:'周六', SUNDAY:'周日' };

  function syncControl() {
    const s = api.syncFeedback(card);
    const text = s.syncing ? s.text : s.missing ? '待补查 ' + s.missing + ' 通' : s.text;
    return '<span class="ali-sync-hint" role="status">' + esc(text) + '</span>' +
      action('sync', '同步结果', 'btn btn-default', s.syncing || !card.called);
  }

  function overviewActions() {
    return '<div class="jd-overview-actions">' +
      (card.assigned ? syncControl() : action('overviewExample', '导入示例名单（12 人）')) +
      action('upload', '手动导入', primary) + '</div>';
  }

  function taskDetail() {
    const info = api.taskDetail(card);
    const row = (label, value, wide = false) =>
      '<div class="task-detail-row' + (wide ? ' jd-wide' : '') + '"><div class="task-detail-label">' + label +
      '</div><div class="task-detail-value">' + cell(value) + '</div></div>';
    const days = info.CallDays.map(day => dates[day] || day).join('、');
    const times = info.CallTimes.map(t => t.StartTime.slice(0,5) + '–' + t.EndTime.slice(0,5)).join('、');
    const status = ['初始化','运行中','已停止','启动失败'][info.Status];
    const rate = info.TotalCount ? info.TotalCallCount / info.TotalCount : 0;
    const expiry = ['长期有效', '导入后 ' + info.CallExpireMinutes + ' 分钟', info.CallExpireDate][info.CallExpireType];
    return '<div class="task-detail-section jd-task-fields ali-task-fields">' +
      '<div class="task-detail-row jd-wide jd-progress"><div class="task-detail-label">外呼进度</div>' +
      '<div class="task-detail-value"><strong>' + info.TotalCallCount + ' / ' + info.TotalCount + '</strong>' +
      '<progress max="1" value="' + rate + '" aria-label="已拨打占有效明细比例"></progress>' +
      '<span>待呼叫 ' + card.pending + '　已过滤 ' + card.filtered + '　呼叫失败 ' + card.failed + '　已收话单 ' + info.received + '</span></div>' +
      '<div class="jd-overview-actions">' + syncControl() + '</div></div>' +
      row('创建日期',info.created) + row('智能体名称',withId(info.AgentName, info.AgentId)) +
      row('阿里任务 ID',info.TaskId) + row('任务名称',info.TaskName) +
      row('关联场景',info.scenes.join('、')) + row('阿里原始状态',status) +
      row('所属应用',withId(info.ApplicationName, info.ApplicationCode)) + row('导入批次',card.ali.batches.length) +
      row('启动方式',info.StartType === 'IMMEDIATE' ? '立即启动' : '定时启动') + row('最近启动时间',info.started) +
      row('线路编码', info.LineEncoding) + row('任务并发数',info.ConcurrentCount) +
      row('主叫号码', mask(info.CallerNumber)) + row('号码类型',info.PhoneType === 0 ? '阿里云号码' : '自带线路') +
      row('拨打时间段',days + '　' + times,true) +
      row('自动重拨设置',info.RetryEnable ? info.RetryReasons.map(code=>api.callLabels[code] || code).join('、') +
        '，最多重拨 ' + info.RetryCount + ' 次，间隔 ' + info.RetryInterval + ' 分钟' : '关闭') + row('明细有效期',expiry) +
      row('待提交',card.draft) + row('已取消',card.cancelled) +
      '</div><p class="jd-task-note">进度按已拨打条数与已提交的未取消明细计算。时段与策略为模拟配置，启动后加速演示，不发起真实呼叫。</p>';
  }

  function pick(row) {
    const checkbox = '<input type="checkbox" class="jd-pick" aria-label="选择明细 ' + esc(row.key) + '"' +
      (selected.has(row.key) ? ' checked' : '') + '> ';
    return checkbox + cell(mask(row.phone));
  }

  function columns(tab) {
    const phone = ['用户号码', r => mask(r.phone), r => (tab === '待呼叫' ? r.canCancel : r.group === '待提交') ? pick(r) : cell(mask(r.phone))];
    const scene = ['业务场景', r => r.name];
    const batch = ['批次号', r => r.batchId];
    const outId = ['业务流水号', r => r.outId];
    const submitTime = ['号码提交时间', r => r.submittedAt];
    const detail = ['明细 ID', r => r.detailId];
    const count = ['已拨打次数', r => r.calls.length];
    const result = ['外呼结果', r => r.result?.status || r.group, r => badge(
      r.latest && !r.latest.connected ? '未接通' : r.group, r.result?.status || r.group)];
    const recordLink = r => r.latest?.sessionId ? action('records', '通话记录', link) : action('sync','补查',link,api.syncFeedback(card).syncing);
    if (tab === '待呼叫') return [phone, scene, batch, outId, submitTime, detail,
      ['等待呼叫时长', r => waitText(r.submittedAt)], ['执行状态', r => r.execStatus],
      ['操作', null, r => r.canCancel ? action('cancel', '取消呼叫', link) : '已入队']];
    if (tab === '已呼叫') return [phone, scene, batch, outId, result,
      ['呼叫时间', r => r.latest.startTime], ['通话时长', r => r.latest.duration],
      ['主意图', r => r.latest.intent], ['结果来源', r => r.latest.source],
      ['通话 ID', r => r.latest.sessionId], ['操作', null, recordLink]];
    if (tab === '已过滤' || tab === '呼叫失败') {
      const prefix = tab === '已过滤' ? '过滤' : '失败';
      return [phone, scene, batch, outId, submitTime, detail, [prefix + '原因', r => r.result.status],
        [prefix + '时间', r => r.result.startTime]];
    }
    return [phone, scene, batch, outId, ['号码分配时间',r => r.importedAt], count, result,
      ['提交状态', r => r.group === '待提交' ? '待提交' : r.group === '已取消' ? '已取消' : '已提交'],
      ['操作', null, r => {
        if (r.latest) return recordLink(r);
        if (r.group === '待提交') return action('remove','移除',link + ' jd-remove');
        if (r.group === '已取消') return '—';
        return action('locate',r.group === '待呼叫' ? '排队详情' : '查看原因',link);
      }]];
  }

  function renderToolbar(tab, matches) {
    const buttons = [];
    if (tab === '已分配') {
      if (!card.assigned) buttons.push(action('example','导入分类示例（10 人）'));
      buttons.push(action('upload', '手动导入', primary));
      if (card.draft) buttons.push(action('submit','提交阿里','btn btn-default',!selected.size),
        action('removeMany','批量移除','btn btn-default',!selected.size));
    } else if (tab === '待呼叫') {
      buttons.push(action('cancelMany','批量取消呼叫','btn btn-default',!selected.size));
    } else {
      if (tab === '已呼叫') buttons.push(syncControl());
      buttons.push(action('export', '导出', primary, !matches.length));
    }
    const hint = {
      '已分配': card.draft || card.cancelled ? '，待提交 ' + card.draft + ' 条，已取消 ' + card.cancelled + ' 条' : '，同一号码多次导入分别保留',
      '待呼叫': '，仅初始化且尚未入队的明细可取消',
      '已呼叫': '，通话记录按本条明细定位',
      '已过滤': '，按明确的拦截原因归类',
      '呼叫失败': '，仅显示已提交后执行失败的明细'
    }[tab];
    return '<div class="scene-detail-summary"><span>共 ' + matches.length + ' 条明细' + hint +
      '</span><div class="scene-detail-actions">' + buttons.join('') + '</div></div>';
  }

  function handle(command, row) {
    const keys = row ? [row.key] : [...selected];
    switch (command) {
      case 'toggle': api.toggleTask(card); break;
      case 'overviewExample': api.importExample(card,'overview', originSceneId); break;
      case 'example': api.importExample(card,'roster',originSceneId); break;
      case 'upload': api.manage(card.id,originSceneId); break;
      case 'sync': api.syncResults(card); break;
      case 'submit': {
        selected.clear();
        const n = api.updateDrafts(card, keys, true);
        showToast('已提交阿里 ' + n + ' 条', n === keys.length ? 'success' : 'warning');
        break;
      }
      case 'remove':
      case 'removeMany':
        modal('移除待提交号码', '确认从中台移除 ' + keys.length + ' 条未提交的明细？', () => {
          selected.clear();
          showToast('已移除 ' + api.updateDrafts(card, keys, false) + ' 条', 'success');
        });
        break;
      case 'cancel':
      case 'cancelMany':
        modal('取消呼叫', '确认取消 ' + keys.length + ' 条明细？已入队或正在呼叫的号码无法取消。', () => {
          selected.clear();
          const n = api.cancel(card, keys);
          showToast('已取消 ' + n + ' 条，未取消 ' + (keys.length - n) + ' 条', n === keys.length ? 'success' : 'warning');
        }, '确认取消呼叫');
        break;
      case 'records':
        if (!document.getElementById('sub-result').classList.contains('open')) {
          window.Nav.toggleMenu(document.getElementById('nav-result'), 'result');
        }
        window.Nav.navigateTo('result-records','result-records');
        window.Pages['result-records'].showForAliTask(card.ali.TaskId, row);
        break;
    }
  }
  return { taskDetail, overviewActions, columns, renderToolbar, handle };
};
