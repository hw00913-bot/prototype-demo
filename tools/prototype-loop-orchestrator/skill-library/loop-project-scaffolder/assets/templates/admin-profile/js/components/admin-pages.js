(function () {
  'use strict';

  function heading(title) {
    return '<header class="admin-page__heading" data-rtl-region="page-header"><h1>' +
      escapeText(title) + '</h1></header>';
  }

  function escapeText(value) {
    var text = document.createElement('span');
    text.textContent = String(value);
    return text.innerHTML;
  }

  window.AdminPages = {
    escapeText: escapeText,
    list: function (page) {
      return '<section class="admin-page" data-rtl-page-type="list">' + heading(page.title) +
        '<section class="admin-panel" aria-label="筛选条件" data-rtl-region="filters">' + page.filters + '</section>' +
        '<section class="admin-panel" aria-label="查询结果">' +
          '<div class="admin-row admin-page__toolbar" data-rtl-region="toolbar">' + page.toolbar + '</div>' +
          '<div class="admin-table-area" data-rtl-region="table">' + page.table + '</div>' +
          '<nav class="admin-row admin-page__actions" aria-label="结果分页" data-rtl-region="pagination">' +
            page.pagination + '</nav>' +
        '</section>' +
      '</section>';
    },
    editDetail: function (page) {
      return '<section class="admin-page" data-rtl-page-type="edit-detail">' + heading(page.title) +
        '<section class="admin-panel" aria-label="资料内容">' +
          '<div data-rtl-region="form">' + page.form + '</div>' +
          '<div class="admin-row admin-page__actions" data-rtl-region="page-actions">' + page.actions + '</div>' +
        '</section>' +
      '</section>';
    },
    workbench: function (page) {
      return '<section class="admin-page" data-rtl-page-type="workbench">' + heading(page.title) +
        '<div class="admin-workbench">' +
          '<section class="admin-panel" aria-label="待办队列" data-rtl-region="queue">' + page.queue + '</section>' +
          '<section class="admin-panel" aria-label="办理区" data-rtl-region="workspace">' + page.workspace + '</section>' +
          '<aside class="admin-panel" aria-label="辅助信息" data-rtl-region="context">' + page.context + '</aside>' +
        '</div>' +
      '</section>';
    },
  };
})();
