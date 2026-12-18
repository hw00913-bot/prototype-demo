/* 阿里、京东共用的名单筛选、分页、选择、确认、导出和钻取。 */
window.createOutboundTaskView = function (card, actions) {
  'use strict';
  const { escapeHtml: esc, maskJdPhone: mask } = actions;
  const api = card.ali ? window.AliTasks : window.JdYanxiDemo;
  const prefix = card.ali ? 'ali' : 'jd';
  const pickId = prefix + 'PickPage';
  const searchId = prefix + 'RosterSearch';
  const rowKey = row => row.key ?? row.phone;
  const selectable = row => tab === '已分配' ? row.group === '待提交' : tab === '待呼叫' && row.canCancel;
  const pageSize = 20;
  const selected = new Set();
  let tab = '已分配', page = 1, query = '', targetKey = null, visible = [], matches = [];
  const counts = () => ({ '已分配': card.assigned, '待呼叫': card.pending, '已呼叫': card.called, '已过滤': card.filtered, '呼叫失败': card.failed });
  const cell = value => esc(value === '' || value == null ? '—' : value);
  const withId = (name, id) => name && id ? name + '（' + id + '）' : name || id || '—';

  const helpers = { cell, withId, selected, action, badge, waitText, modal };
  const view = (card.ali ? window.createAliTaskView : window.createJdTaskView)(card, actions, helpers);

  function badge(group, text) {
    const color = { '已过滤': 'orange', '呼叫失败': 'red', '待提交': 'gray', '待呼叫': 'blue', '已呼叫': 'green', '未接通': 'gray', '已取消': 'gray' }[group];
    return '<span class="jd-roster-badge jd-' + color + '">' + cell(text) + '</span>';
  }

  function action(code, label, style = 'btn btn-default', disabled = false, title = '') {
    return '<button type="button" data-task-action="' + code + '" class="' + style + '"' +
      (disabled ? ' disabled' : '') + (title ? ' title="' + esc(title) + '"' : '') + '>' + label + '</button>';
  }

  function waitText(value, asOf = Date.now()) {
    const seconds = Math.max(0, Math.floor((asOf - Date.parse(value.replace(' ', 'T') + '+08:00')) / 1000));
    if (!Number.isFinite(seconds)) return '—';
    return seconds < 60 ? seconds + ' 秒' : Math.floor(seconds / 60) + ' 分 ' + seconds % 60 + ' 秒';
  }

  function renderRoster(name) {
    if (tab !== name) {
      tab = name;
      page = 1;
      query = '';
      targetKey = null;
      selected.clear();
    }
    const rows = api.roster(card);
    // 已分配按记录定义只展示待提交（待分发）号码；其余页签按各自分组展示。
    matches = rows.filter(r => (targetKey === null || rowKey(r) === targetKey) &&
      r.group === (tab === '已分配' ? '待提交' : tab) &&
      (!query || r.name.includes(query) || r.outId?.includes(query) || r.detailId?.includes(query) || r.phone.includes(query) || mask(r.phone).includes(query)));
    if (tab === '呼叫失败') matches.sort((a,b) => b.submittedAt.localeCompare(a.submittedAt) || b.result.startTime.localeCompare(a.result.startTime));
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    page = Math.min(pages, Math.max(page, 1));
    visible = matches.slice((page - 1) * pageSize, page * pageSize);
    const cols = view.columns(tab);
    const allowed = new Set(rows.filter(selectable).map(rowKey));
    selected.forEach(key => { if (!allowed.has(key)) selected.delete(key); });
    const drafts = visible.filter(selectable);
    const pickAll = drafts.length ? '<input type="checkbox" id="' + pickId + '" aria-label="选择本页可操作号码"' +
      (drafts.every(r => selected.has(rowKey(r))) ? ' checked' : '') + '> ' : '';
    const header = cols.map(([label], i) => '<th>' + (!i ? pickAll : '') + label + '</th>').join('');
    const body = visible.map((r, i) => '<tr data-row="' + i + '">' + cols.map(([, value, html]) =>
      '<td>' + (html ? html(r) : cell(value(r))) + '</td>').join('') + '</tr>').join('');
    const label = card.ali ? '场景 / 号码 / 流水号' : '客户姓名 / 号码';
    const filter = '<form class="scene-detail-filter jd-roster-filter"><label for="' + searchId + '">' + label + '</label>' +
      '<input type="search" id="' + searchId + '" class="filter-input" placeholder="' + (card.ali ? '输入场景、号码或业务流水号' : '请输入姓名或号码') + '" value="' + esc(query) + '">' +
      action('reset', '重置') + '<button type="submit" class="btn btn-primary">查询</button>' +
      (selected.size ? '<span>已选 ' + selected.size + ' 人</span>' : '') + '</form>';
    const pager = pages > 1 ? '<div class="scene-detail-pagination"><span>每页 ' + pageSize + ' 条，共 ' + matches.length + ' 条</span><div>' +
      action('prev', '上一页', 'btn btn-default', page === 1) + page + ' / ' + pages +
      action('next', '下一页', 'btn btn-default', page === pages) + '</div></div>' : '';
    return '<div class="jd-roster">' + filter + view.renderToolbar(tab, matches) +
      '<div class="scene-detail-table-wrap"><table class="scene-detail-table' + (tab === '已呼叫' ? ' jd-called-table' : '') +
      (cols.at(-1)[0] === '操作' ? ' jd-has-action' : '') + '"><thead><tr>' + header + '</tr></thead><tbody>' +
      (body || '<tr><td colspan="' + cols.length + '"><div class="scene-detail-empty">' +
        (query ? '未找到匹配的客户' : '暂无' + tab + '号码') + '</div></td></tr>') + '</tbody></table></div>' + pager + '</div>';
  }

  function modal(title, content, onConfirm, confirmLabel = '确认移除') {
    const box = document.createElement('dialog');
    box.className = 'jd-roster-dialog' + (onConfirm ? ' jd-confirm' : '');
    box.setAttribute('aria-label', title);
    box.innerHTML = '<form method="dialog"><div class="intent-config-header"><strong>' + esc(title) + '</strong>' +
      '<button value="close" class="intent-config-close" aria-label="关闭">×</button></div>' +
      '<div class="jd-dialog-body">' + content + '</div><div class="intent-config-footer">' +
      (onConfirm ? '<button class="btn btn-default" value="cancel">取消</button>' +
        '<button class="btn btn-primary" value="confirm">' + esc(confirmLabel) + '</button>' : '<button class="btn btn-primary">知道了</button>') +
      '</div></form>';
    document.body.appendChild(box);
    box.onclose = () => {
      box.remove();
      if (onConfirm && box.returnValue === 'confirm') onConfirm();
    };
    box.showModal();
  }

  function exportRows() {
    const cols = view.columns(tab).filter(([, value]) => value);
    const quote = value => {
      let text = String(value ?? '');
      if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    };
    const table = [cols.map(c => c[0]), ...matches.map(r => cols.map(c => c[1](r)))];
    const csv = table.map(row => row.map(quote).join(',')).join('\r\n');
    const file = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = (card.ali ? '阿里-' + card.ali.TaskId : '京东-' + card.jd.jobId) + '-' + tab + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function updateTabs(container) {
    const totals = counts();
    container.querySelectorAll('.scene-detail-subtab').forEach(node => {
      node.dataset.count = totals[node.textContent.trim()];
    });
  }

  function attach(backdrop) {
    const refresh = () => {
      const content = backdrop.querySelector('#sceneSubContent');
      if (content) content.innerHTML = renderRoster(tab);
    };
    const search = (value, exactKey = null) => {
      page = 1;
      targetKey = exactKey;
      query = value.trim();
      selected.clear();
      refresh();
    };
    backdrop.addEventListener('submit', e => {
      if (!e.target.matches('.jd-roster-filter')) return;
      e.preventDefault();
      search(e.target.querySelector('input').value);
    });
    backdrop.addEventListener('change', e => {
      if (!e.target.matches('#' + pickId + ', .jd-pick')) return;
      const rows = e.target.id === pickId ? visible : [visible[e.target.closest('tr').dataset.row]];
      rows.filter(selectable).forEach(r => e.target.checked ? selected.add(rowKey(r)) : selected.delete(rowKey(r)));
      refresh();
    });
    backdrop.addEventListener('click', e => {
      const button = e.target.closest('[data-task-action]');
      if (!button) return;
      const row = visible[button.closest('tr')?.dataset.row];
      switch (button.dataset.taskAction) {
        case 'reset': search(''); break;
        case 'next': page++; refresh(); break;
        case 'prev': page--; refresh(); break;
        case 'locate':
          [...backdrop.querySelectorAll('.scene-detail-subtab')].find(node => node.textContent.trim() === row.group)?.click();
          search(mask(row.phone), rowKey(row));
          break;
        case 'example': search(''); view.handle('example'); break;
        case 'export': exportRows(); break;
        default: view.handle(button.dataset.taskAction, row); break;
      }
    });
  }

  return { ...view, renderRoster, attach, updateTabs };
};
