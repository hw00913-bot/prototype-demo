/**
 * js/pages/usage.js — 当前登录租户使用情况
 * 只从登录态 currentTenantId 取数，不接受页面传入任意租户覆盖。
 */
(function () {
  'use strict';

  var lastListScrollTop = 0;
  var restoreListScroll = false;
  var detailRequest = 0;

  function escapeText(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function getData() {
    return window.MockRechargeIteration || { tenants: [], authContexts: {}, dailyUsage: {} };
  }

  function getAuth() {
    var data = getData();
    return (data.authContexts || {})[data.activeAuthKey] || null;
  }

  function getCurrentTenant() {
    var auth = getAuth();
    if (!auth || auth.role !== 'tenant_user' || !auth.currentTenantId) return null;
    if (!(auth.accessibleTenantIds || []).some(function (id) { return String(id) === String(auth.currentTenantId); })) return null;
    return (getData().tenants || []).find(function (tenant) { return String(tenant.id) === String(auth.currentTenantId); }) || null;
  }

  function formatMinutes(value) {
    return Number(value || 0).toLocaleString('zh-CN') + ' 分钟';
  }

  function statusMeta(status) {
    var map = {
      active: { text: '有效', cls: 'active' },
      pending: { text: '待生效', cls: 'pending' },
      invalid: { text: '服务区间异常', cls: 'expired' },
      expired: { text: '已过期', cls: 'expired' },
      not_opened: { text: '未开通', cls: 'not-opened' }
    };
    return map[status] || map.not_opened;
  }

  function formatValidity(entitlement) {
    if (!entitlement || !entitlement.effectiveAt || !entitlement.expiresAt) return '—';
    return window.RechargeService.format(entitlement.effectiveAt) + ' 至 ' + window.RechargeService.format(entitlement.expiresAt) + '（北京时间）';
  }

  function renderUnauthorized() {
    return '<div class="usage-page"><div class="usage-state-card usage-unauthorized" data-anno="usage-access-denied" data-anno-page="usage" data-anno-label="使用情况权限拦截" data-anno-kind="region" data-anno-fields="FLD-033,FLD-073"><div class="usage-state-icon">🔒</div><h2>当前账号无使用情况查看权限</h2><p>超级管理员及非租户账号不展示入口，直接访问也不会返回任何租户明细。</p></div></div>';
  }

  function renderOverview(tenant) {
    var entitlement = tenant.entitlement || {};
    var pool = tenant.unifiedMinutePool || {};
    var meta = statusMeta(window.RechargeService.status(entitlement));
    var product = (getData().products || {})[entitlement.productType];
    var productName = window.RechargeService.status(entitlement) === 'not_opened' ? '未开通套餐' : product ? product.name : '服务套餐信息不完整';
    return '<section class="usage-overview" data-anno="usage-current-tenant-overview" data-anno-page="usage" data-anno-label="当前租户有效期与可用分钟" data-anno-kind="region" data-anno-fields="FLD-030,FLD-032,FLD-033,FLD-034,FLD-039,FLD-043,FLD-044">' +
      '<div class="usage-tenant-heading"><div><span>当前登录租户</span><h1>' + escapeText(tenant.name) + '</h1><small>' + escapeText(tenant.id) + '</small></div><em class="tenant-commercial-tag ' + (tenant.commercialFlag === 'commercial' ? 'commercial' : 'trial') + '">' + (tenant.commercialFlag === 'commercial' ? '商用' : '试用') + '</em></div>' +
      '<div class="usage-metric-grid"><div class="usage-metric"><span>当前套餐 · ' + escapeText(productName) + '</span><strong data-anno="usage-service-status" data-anno-page="usage" data-anno-label="服务状态" data-anno-kind="status" data-anno-fields="FLD-039"><em class="tenant-service-status ' + meta.cls + '">' + meta.text + '</em></strong><small>' + formatValidity(entitlement) + '</small></div><div class="usage-metric primary"><span>可用分钟</span><strong>' + formatMinutes(pool.availableMinutes) + '</strong><small>统一分钟池</small></div></div>' +
    '</section>';
  }

  function renderDailyRows(tenantId) {
    var rows = (getData().dailyUsage || {})[tenantId] || [];
    if (!rows.length) {
      return '<div class="usage-inline-empty" data-anno="usage-daily-empty" data-anno-page="usage" data-anno-label="按日使用明细空状态" data-anno-kind="region" data-anno-fields="FLD-041,FLD-042"><div>暂无已结算通话分钟</div><p>有已接通通话完成结算后，将按自然日展示消耗。</p></div>';
    }
    return '<div class="usage-table-wrap"><table class="usage-table"><thead><tr><th>日期</th><th>当日消耗通话分钟</th><th>操作</th></tr></thead><tbody>' + rows.map(function (item) {
      return '<tr><td>' + item.date + '</td><td><strong>' + formatMinutes(item.dailyConsumedMinutes) + '</strong></td><td><button class="usage-detail-link" onclick="window.Pages.usage.openDailyDetail(\'' + item.date + '\')">查看任务明细</button></td></tr>';
    }).join('') + '</tbody></table></div>';
  }

  function renderTenantPage(tenant) {
    if (tenant.usageState === 'loading') return '<div class="usage-page"><div class="usage-state-card" role="status">正在加载当前租户使用情况…</div></div>';
    if (tenant.usageState === 'error') {
      return '<div class="usage-page"><div class="usage-page-header"><span>租户自助</span><h1>使用情况</h1></div><div class="usage-state-card" data-anno="usage-load-error" data-anno-page="usage" data-anno-label="使用情况加载失败与重试" data-anno-kind="region" data-anno-fields="FLD-033,FLD-030,FLD-041"><div class="usage-state-icon error">!</div><h2>使用情况加载失败</h2><p>当前为异常演示状态，未返回或拼接其他租户数据。</p><button class="btn btn-primary" onclick="window.Pages.usage.retry()">重新加载</button></div></div>';
    }
    var status = window.RechargeService.status(tenant.entitlement);
    var expiredNotice = status === 'expired'
      ? '<div class="usage-expired-notice" data-anno="usage-expired-state" data-anno-page="usage" data-anno-label="服务已过期状态" data-anno-kind="region" data-anno-fields="FLD-039,FLD-043">当前服务已过期，余额仅供查询，无法继续发起外呼。</div>'
      : status === 'pending' ? '<div class="usage-expired-notice">当前服务待生效，开始时间之前不能发起新外呼；分钟已入统一池。</div>'
      : status === 'invalid' ? '<div class="usage-data-mismatch">服务区间异常，请联系管理员核对；当前不能发起新外呼。</div>' : '';
    return '<div class="usage-page">' +
      '<div class="usage-page-header"><span>租户自助</span><h1>使用情况</h1><p>查看当前登录租户的服务有效期、可用分钟与日消耗。</p></div>' +
      expiredNotice + renderOverview(tenant) +
      '<section class="usage-daily-card" data-anno="usage-daily-list" data-anno-page="usage" data-anno-label="按日消耗通话分钟" data-anno-kind="region" data-anno-fields="FLD-041,FLD-042"><div class="usage-section-heading"><div><h2>使用明细</h2><p>按日统计已接通并完成结算的通话分钟，未接通不计入。</p></div><span>当前租户</span></div>' + renderDailyRows(tenant.id) + '</section>' +
    '</div>';
  }

  function getDailySummary(tenantId, date) {
    return ((getData().dailyUsage || {})[tenantId] || []).find(function (item) { return item.date === date; }) || null;
  }

  function getTaskDetailState(tenantId, date) {
    return (((getData().taskUsageStates || {})[tenantId] || {})[date]) || 'loaded';
  }

  function renderTaskDetailState(tenant, date, kind, message) {
    if (kind === 'loading') return '<div class="usage-page usage-task-detail-page"><div class="usage-state-card" role="status">正在加载当日任务明细…</div></div>';
    var isError = kind === 'error';
    return '<div class="usage-page usage-task-detail-page"><div class="usage-detail-toolbar"><button class="usage-back-link" data-anno="usage-detail-state-back" data-anno-page="usage" data-anno-label="从任务状态返回按日明细" data-anno-kind="action" data-anno-fields="FLD-055" onclick="window.Pages.usage.backToDailyList()">← 返回使用情况</button></div><div class="usage-state-card" data-anno="usage-task-state" data-anno-page="usage" data-anno-label="任务分钟明细状态" data-anno-kind="region" data-anno-fields="FLD-048,FLD-055,FLD-045"><div class="usage-state-icon ' + (isError ? 'error' : '') + '">' + (isError ? '!' : '∅') + '</div><h2>' + (isError ? '任务明细加载失败' : '暂无任务分钟明细') + '</h2><p>' + message + '</p>' + (isError ? '<button class="btn btn-primary" onclick="window.Pages.usage.retryTaskDetail(\'' + date + '\')">重新加载</button>' : '') + '<small>' + tenant.name + ' · ' + date + '</small></div></div>';
  }

  function renderTaskDetailForTenant(date, requestedTenantId) {
    var auth = getAuth();
    if (!auth || auth.role !== 'tenant_user' || !auth.currentTenantId) return renderUnauthorized();
    if (requestedTenantId && String(requestedTenantId) !== String(auth.currentTenantId)) return renderUnauthorized();
    var tenant = getCurrentTenant();
    if (!tenant) return renderUnauthorized();
    var daily = getDailySummary(tenant.id, date);
    if (!daily) return renderTaskDetailState(tenant, date, 'empty', '所选日期没有当前租户的日汇总记录，未生成伪任务数据。');
    if (getTaskDetailState(tenant.id, date) === 'error') return renderTaskDetailState(tenant, date, 'error', '当前为异常演示状态，未返回或拼接其他租户任务。');
    if (getTaskDetailState(tenant.id, date) === 'loading') return renderTaskDetailState(tenant, date, 'loading', '');
    var tasks = (((getData().taskUsage || {})[tenant.id] || {})[date]) || [];
    if (!tasks.length && Number(daily.dailyConsumedMinutes || 0) === 0) return renderTaskDetailState(tenant, date, 'empty', '该日没有可展示的已结算任务记录。');
    var total = tasks.reduce(function (sum, item) { return sum + Number(item.consumedMinutes || 0); }, 0);
    var consistent = total === Number(daily.dailyConsumedMinutes || 0);
    var rows = tasks.map(function (item) {
      return '<tr><td><strong>' + escapeText(item.taskId) + '</strong></td><td>' + escapeText(item.taskName || '未命名任务') + '</td><td>' + Number(item.connectedCalls || 0).toLocaleString('zh-CN') + '</td><td>' + Number(item.unconnectedCalls || 0).toLocaleString('zh-CN') + '</td><td><strong>' + formatMinutes(item.consumedMinutes) + '</strong></td></tr>';
    }).join('');
    return '<div class="usage-page usage-task-detail-page" data-anno="usage-task-detail" data-anno-page="usage" data-anno-label="每日任务分钟消耗明细" data-anno-kind="region" data-anno-fields="FLD-048,FLD-055,FLD-045,FLD-046,FLD-047,FLD-049,FLD-062,FLD-063">' +
      '<div class="usage-detail-toolbar"><button class="usage-back-link" data-anno="usage-detail-back" data-anno-page="usage" data-anno-label="返回按日使用明细" data-anno-kind="action" data-anno-fields="FLD-055" onclick="window.Pages.usage.backToDailyList()">← 返回使用情况</button></div>' +
      '<div class="usage-page-header"><span>使用情况 / 任务明细</span><h1>' + date + ' 任务分钟消耗</h1><p>仅展示当前登录租户当日已结算任务。</p></div>' +
      '<div class="usage-detail-context"><div><span>当前租户</span><strong>' + tenant.name + '</strong><small>' + tenant.id + '</small></div><div><span>日期</span><strong>' + date + '</strong></div><div><span>一级日汇总</span><strong>' + formatMinutes(daily.dailyConsumedMinutes) + '</strong></div></div>' +
      (!consistent ? '<div class="usage-data-mismatch" data-anno="usage-task-mismatch" data-anno-page="usage" data-anno-label="任务合计与日汇总不一致" data-anno-kind="region" data-anno-fields="FLD-042,FLD-047,FLD-049">数据异常：任务合计 ' + formatMinutes(total) + '，与一级日汇总 ' + formatMinutes(daily.dailyConsumedMinutes) + ' 不一致。页面不会静默修正。<button class="btn btn-default" onclick="window.Pages.usage.retryTaskDetail(\'' + date + '\')">重新加载</button></div>' : '') +
      '<section class="usage-daily-card usage-task-card"><div class="usage-section-heading"><div><h2>任务消耗明细</h2><p>已接通不足 1 分钟按 1 分钟计量，未接通不消耗分钟。</p></div><span>' + tasks.length + ' 个任务</span></div>' +
        '<div class="usage-table-wrap" data-anno="usage-task-table" data-anno-page="usage" data-anno-label="任务分钟消耗列表" data-anno-kind="region" data-anno-fields="FLD-045,FLD-046,FLD-047,FLD-062,FLD-063"><table class="usage-table usage-task-table"><thead><tr><th>任务 ID</th><th>任务名称</th><th>已接通</th><th>未接通</th><th data-anno="usage-task-minutes" data-anno-page="usage" data-anno-label="任务消耗分钟" data-anno-kind="field" data-anno-fields="FLD-047">消耗分钟</th></tr></thead><tbody>' + rows + '</tbody><tfoot><tr data-anno="usage-task-total" data-anno-page="usage" data-anno-label="任务分钟当日合计" data-anno-kind="status" data-anno-fields="FLD-042,FLD-047,FLD-049"><td colspan="4">当日合计 <small>' + (consistent ? '与一级日汇总一致' : '数据异常') + '</small></td><td><strong>' + formatMinutes(total) + '</strong></td></tr></tfoot></table></div>' +
      '</section></div>';
  }

  function renderForTenant(requestedTenantId) {
    var auth = getAuth();
    if (!auth || auth.role !== 'tenant_user' || !auth.currentTenantId) return renderUnauthorized();
    if (requestedTenantId && String(requestedTenantId) !== String(auth.currentTenantId)) return renderUnauthorized();
    var tenant = getCurrentTenant();
    return tenant ? renderTenantPage(tenant) : renderUnauthorized();
  }

  function render() {
    detailRequest++;
    return renderForTenant();
  }

  function retry() {
    var tenant = getCurrentTenant();
    if (!tenant) return;
    tenant.usageState = 'loaded';
    if (window.Nav) window.Nav.navigateTo('usage', 'usage');
    if (window.showToast) window.showToast('使用情况已重新加载', 'success');
  }

  function openDailyDetail(date, requestedTenantId, preserveScroll) {
    var usagePage = document.querySelector('.usage-page');
    if (!preserveScroll && usagePage) lastListScrollTop = usagePage.scrollTop;
    var container = document.getElementById('page-content');
    if (!container) return;
    var tenant = getCurrentTenant(), auth = getAuth(), request = ++detailRequest;
    if (!tenant || (requestedTenantId && String(requestedTenantId) !== String(tenant.id))) {
      container.innerHTML = renderUnauthorized(); return;
    }
    var tenantId = String(tenant.id), actorId = auth.id;
    container.innerHTML = renderTaskDetailState(tenant, date, 'loading', '');
    setTimeout(function () {
      var current = getCurrentTenant(), currentAuth = getAuth();
      if (request !== detailRequest || !current || String(current.id) !== tenantId || !currentAuth || currentAuth.id !== actorId || !container.querySelector('.usage-task-detail-page')) return;
      container.innerHTML = renderTaskDetailForTenant(date, tenantId);
    }, 180);
    var breadcrumb = document.getElementById('breadcrumb');
    if (breadcrumb) breadcrumb.innerHTML = '<span class="bc-current">使用情况 / 任务明细</span>';
  }

  function backToDailyList() {
    detailRequest++;
    restoreListScroll = true;
    if (window.Nav) window.Nav.navigateTo('usage', 'usage');
  }

  function retryTaskDetail(date) {
    var tenant = getCurrentTenant();
    if (!tenant) return;
    getData().taskUsageStates = getData().taskUsageStates || {};
    getData().taskUsageStates[tenant.id] = getData().taskUsageStates[tenant.id] || {};
    getData().taskUsageStates[tenant.id][date] = 'loaded';
    openDailyDetail(date, tenant.id, true);
    if (window.showToast) window.showToast('任务明细已重新加载', 'success');
  }

  function init() {
    if (!restoreListScroll) return;
    restoreListScroll = false;
    setTimeout(function () {
      var page = document.querySelector('.usage-page');
      if (page) page.scrollTop = lastListScrollTop;
    }, 0);
  }

  window.Pages = window.Pages || {};
  window.Pages.usage = {
    render: render,
    renderForTenant: renderForTenant,
    renderTaskDetailForTenant: renderTaskDetailForTenant,
    init: init,
    retry: retry,
    openDailyDetail: openDailyDetail,
    backToDailyList: backToDailyList,
    retryTaskDetail: retryTaskDetail,
    onAuthChanged: function () { detailRequest++; lastListScrollTop = 0; restoreListScroll = false; }
  };
})();
