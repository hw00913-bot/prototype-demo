/**
 * js/pages/report-call.js — 通话统计
 * 以中科金接入 demo 为底座，合并六平台统计与平台筛选；
 * 阿里与京东行按本地演示任务已入账话单实时聚合（随任务事件自动刷新）。
 */
(function () {
  'use strict';

  var activeTab = 'call';

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatRate(value, total) {
    if (!total) return '0.00%';
    return ((value / total) * 100).toFixed(2) + '%';
  }

  function formatDuration(totalSeconds) {
    totalSeconds = Math.max(0, Math.round(Number(totalSeconds) || 0));
    if (!totalSeconds) return '-';
    var h = Math.floor(totalSeconds / 3600), m = Math.floor(totalSeconds % 3600 / 60), s = totalSeconds % 60;
    if (h) return h + '小时' + m + '分' + s + '秒';
    if (m) return m + '分' + s + '秒';
    return s + '秒';
  }

  function buildLiveRow(date, sceneName, platformName, dials, roster, connected, missed, seconds) {
    return {
      date: date, sceneName: sceneName, platformName: platformName,
      dialTotal: dials, rosterTotal: roster, connectedTotal: connected, missedTotal: missed,
      duration: formatDuration(seconds), avgDuration: connected ? formatDuration(seconds / connected) : '-'
    };
  }

  /* 阿里与京东：按本地演示任务已入账话单聚合。名单总数=已提交客户（京东）或提交明细去重号码（阿里），
     接通/未接通按客户去重，拨打总次数按逐通统计，重拨计入拨打次数不重复计人。 */
  function collectJdRows() {
    if (!window.JdYanxiDemo) return [];
    return (window.MockSceneList || []).filter(function (item) { return item.jd; }).map(function (card) {
      var accepted = window.JdYanxiDemo.roster(card).filter(function (r) { return r.group !== '待提交'; });
      var dials = 0, seconds = 0, connected = 0, missed = 0, latestDate = '';
      accepted.forEach(function (r) {
        var reached = false;
        (r.calls || []).forEach(function (call) {
          dials += 1;
          seconds += Number(call.seconds) || 0;
          if (call.connected) reached = true;
          if (call.startTime && call.startTime > latestDate) latestDate = call.startTime;
        });
        if (reached) connected += 1;
        else if ((r.calls || []).length) missed += 1;
      });
      return buildLiveRow(latestDate ? latestDate.slice(0, 10) : '-',
        card.jd.sceneName, '京东言犀', dials, accepted.length, connected, missed, seconds);
    });
  }

  function collectAliRows() {
    if (!window.AliTasks) return [];
    var rows = [];
    (window.MockSceneList || []).filter(function (item) { return item.ali; }).forEach(function (task) {
      var byScene = {};
      window.AliTasks.roster(task).forEach(function (r) {
        if (r.group === '待提交') return;
        var key = r.name || '未命名场景';
        (byScene[key] = byScene[key] || []).push(r);
      });
      Object.keys(byScene).forEach(function (sceneName) {
        var list = byScene[sceneName];
        var phoneState = {}, dials = 0, seconds = 0, latestDate = '';
        list.forEach(function (r) {
          if (r.group !== '已呼叫') return;
          dials += 1;
          seconds += Number(r.latest && r.latest.seconds) || 0;
          var state = phoneState[r.phone] = phoneState[r.phone] || { dialed: false, connected: false };
          state.dialed = true;
          if (r.latest && r.latest.connected) state.connected = true;
          var time = r.latest && r.latest.startTime;
          if (time && time > latestDate) latestDate = time;
        });
        var phones = Object.keys(phoneState);
        rows.push(buildLiveRow(latestDate ? latestDate.slice(0, 10) : '-', sceneName, '阿里 AI 外呼',
          dials, Object.keys(list.reduce(function (set, r) { set[r.phone] = true; return set; }, {})).length,
          phones.filter(function (p) { return phoneState[p].connected; }).length,
          phones.filter(function (p) { return phoneState[p].dialed && !phoneState[p].connected; }).length,
          seconds));
      });
    });
    return rows;
  }

  function getAllRows() {
    return (window.MockCallStatsRows || []).concat(collectJdRows(), collectAliRows());
  }

  function emptyRow(colspan) {
    return '<tr><td colspan="' + colspan + '"><div class="report-empty"><div class="report-empty-icon">&#128230;</div><div>暂无数据</div></div></td></tr>';
  }

  function renderRows(list) {
    if (!list.length) return emptyRow(11);
    return list.map(function (item, index) {
      var connectedRate = formatRate(item.connectedTotal, item.rosterTotal);
      var touchRate = formatRate(item.connectedTotal + item.missedTotal, item.dialTotal);
      return '<tr><td>' + (index + 1) + '</td><td>' + escapeHtml(item.date) + '</td><td class="report-scene-name">' + escapeHtml(item.sceneName) + '</td><td>' + escapeHtml(item.platformName) + '</td><td>' + item.dialTotal + '</td><td>' + item.rosterTotal + '</td><td>' + item.connectedTotal + '</td><td>' + item.missedTotal + '</td><td>' + connectedRate + '</td><td>' + touchRate + '</td><td>' + escapeHtml(item.duration) + '</td></tr>';
    }).join('');
  }

  function renderCustomerRows(list) {
    if (!list.length) return emptyRow(8);
    return list.map(function (item, index) {
      return '<tr><td>' + (index + 1) + '</td><td>' + escapeHtml(item.date) + '</td><td class="report-scene-name">' + escapeHtml(item.sceneName) + '</td><td>' + escapeHtml(item.platformName) + '</td><td>' + item.rosterTotal + '</td><td>' + item.connectedTotal + '</td><td>' + escapeHtml(item.duration) + '</td><td>' + escapeHtml(item.avgDuration || '-') + '</td></tr>';
    }).join('');
  }

  function renderTabContent(activeTabName) {
    var list = getAllRows();
    if (activeTabName === 'customer') {
      return '<div class="report-table-panel"><div class="report-table-heading"><div></div><div class="report-table-actions"><span class="report-icon-btn" onclick="doRefresh()" title="刷新">&#x21bb;</span><span class="report-icon-btn" onclick="showToast(\'列设置功能开发中\',\'info\')" title="列设置">&#9881;</span></div></div>' +
        '<div class="report-table-scroll"><table class="report-table" style="min-width:1050px;"><thead><tr><th>序号</th><th>呼叫时间</th><th>场景名称</th><th>智能平台</th><th>客户总数</th><th>有效通话客户数</th><th>累计通话时长</th><th>客户平均通话时长</th></tr></thead><tbody>' + renderCustomerRows(list) + '</tbody></table></div></div>';
    }
    return '<div class="report-table-panel"><div class="report-table-actions"><span class="report-icon-btn" onclick="doRefresh()" title="刷新">&#x21bb;</span><span class="report-icon-btn" onclick="showToast(\'列设置功能开发中\',\'info\')" title="列设置">&#9881;</span></div>' +
      '<div class="report-table-scroll"><table class="report-table" data-anno-page="report-call" data-anno-label="通话统计列表" data-anno-kind="table" data-anno-fields="FLD-006,FLD-040,FLD-041,FLD-042,FLD-043,FLD-044,FLD-045" style="min-width:1080px;"><thead><tr><th>序号</th><th>呼叫时间</th><th>场景名称</th><th>智能平台</th><th>拨打总次数</th><th>呼叫名单总数</th><th>接通总数</th><th>未接通总数</th><th>接通率</th><th>触达率</th><th>累计通话时长</th></tr></thead><tbody>' + renderRows(list) + '</tbody></table></div></div>';
  }

  function refreshSceneOptions(page) {
    var sceneSel = page.querySelectorAll('.filter-select')[0];
    if (!sceneSel) return;
    var current = sceneSel.value;
    var names = getAllRows().map(function (item) { return item.sceneName; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    sceneSel.innerHTML = '<option value="">请选择</option>' + names.map(function (name) {
      return '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + '</option>';
    }).join('');
    if ([].some.call(sceneSel.options, function (opt) { return opt.value === current; })) sceneSel.value = current;
  }

  function refreshIfVisible() {
    var page = document.querySelector('.report-call-page');
    if (!page) return;
    refreshSceneOptions(page);
    var content = document.getElementById('reportCallContent');
    if (content) content.innerHTML = renderTabContent(activeTab);
  }

  function doQuery() {
    var page = document.querySelector('.report-call-page');
    if (!page) return;
    var selects = page.querySelectorAll('.filter-select');
    var sceneSel = selects[0];
    var platformSel = selects[1];
    var tbody = page.querySelector('.report-table tbody');

    var sceneVal = sceneSel ? sceneSel.value : '';
    var platformVal = platformSel ? platformSel.value : '';

    if (tbody) {
      var list = getAllRows().filter(function (item) {
        var matchScene = !sceneVal || item.sceneName === sceneVal;
        var matchPlatform = !platformVal || item.platformName === platformVal;
        return matchScene && matchPlatform;
      });
      tbody.innerHTML = renderRows(list);
    }
    showToast('查询完成', 'info');
  }

  function resetFilters() {
    var page = document.querySelector('.report-call-page');
    if (!page) return;
    var inputs = page.querySelectorAll('.filter-date-range input');
    if (inputs[0]) inputs[0].value = '2026-06-01';
    if (inputs[1]) inputs[1].value = '2026-06-03';
    var selects = page.querySelectorAll('.filter-select');
    selects.forEach(function (s) { s.selectedIndex = 0; });
    var tbody = page.querySelector('.report-table tbody');
    if (tbody) {
      tbody.innerHTML = renderRows(getAllRows());
    }
    showToast('已重置筛选条件');
  }

  function render() {
    var sceneOptions = getAllRows().map(function (item) { return item.sceneName; }).filter(function (v, i, a) { return a.indexOf(v) === i; })
      .map(function (name) { return '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + '</option>'; }).join('');
    var platformOptions = '<option value="">全部</option>' + (window.MockPlatforms || []).map(function (p) {
      return '<option value="' + escapeHtml(p.name) + '">' + escapeHtml(p.name) + '</option>';
    }).join('');
    return '<div class="report-call-page">' +
      '<div class="report-page-header"><div class="report-title-row"><span class="report-title">通话统计</span><span class="report-subtitle">创建任务时导入外呼名单，通过手动启动任务进行智能外呼任务。</span></div></div>' +
      '<div class="report-tabs" data-anno-page="report-call" data-anno-label="通话统计口径切换" data-anno-kind="region">' +
        '<button class="report-tab active" onclick="window.Pages[\'report-call\'].switchTab(this,\'call\')">外呼统计</button>' +
        '<button class="report-tab" onclick="window.Pages[\'report-call\'].switchTab(this,\'customer\')">客户统计</button>' +
      '</div>' +
      '<div class="filter-bar" data-anno-page="report-call" data-anno-label="通话统计筛选" data-anno-kind="region" data-anno-fields="FLD-006,FLD-040">' +
        '<div class="filter-item"><label>呼叫时间：</label><div class="filter-date-range"><input type="text" value="2026-06-01"><span class="sep">&#8594;</span><input type="text" value="2026-06-03"><span class="calendar-icon">&#128197;</span></div></div>' +
        '<div class="filter-item"><label>场景名称：</label><select class="filter-select" style="width:180px;"><option value="">请选择</option>' + sceneOptions + '</select></div>' +
        '<div class="filter-item"><label>智能平台：</label><select class="filter-select" style="width:160px;">' + platformOptions + '</select></div>' +
        '<div class="btn-group">' +
          '<button class="btn btn-default" onclick="window.Pages[\'report-call\'].resetFilters()">重置</button>' +
          '<button class="btn btn-primary" onclick="window.Pages[\'report-call\'].doQuery()">查询</button>' +
        '</div>' +
      '</div>' +
      '<div id="reportCallContent">' + renderTabContent('call') + '</div>' +
    '</div>';
  }

  function switchTab(el, tabName) {
    activeTab = tabName;
    document.querySelectorAll('.report-tab').forEach(function (tab) { tab.classList.remove('active'); });
    el.classList.add('active');
    var content = document.getElementById('reportCallContent');
    if (content) content.innerHTML = renderTabContent(tabName);
  }

  /* 任务话单变化时自动刷新（阿里、京东演示任务入账后统计同步更新） */
  document.addEventListener('jd-yanxi:update', refreshIfVisible);
  document.addEventListener('ali-calls:update', refreshIfVisible);

  window.Pages = window.Pages || {};
  window.Pages['report-call'] = { render: render, init: function () {}, switchTab: switchTab, resetFilters: resetFilters, doQuery: doQuery };
})();
