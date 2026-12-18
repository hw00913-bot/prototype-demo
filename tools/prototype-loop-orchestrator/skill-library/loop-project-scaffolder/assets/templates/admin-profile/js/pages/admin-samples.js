(function () {
  'use strict';

  var pages = window.AdminPages;
  var categories = window.AdminCategoryMock;
  var escape = pages.escapeText;

  window.Pages.index = {
    render: function () {
      return pages.workbench({
        title: '工作台',
        queue: '<h2>待办队列</h2><ul><li><a href="#page=admin-list" data-route="admin-list">核对业务分类</a></li></ul>',
        workspace: '<h2>业务配置</h2><p>查询已登记的分类，查看分类状态，或登记一项新的分类。</p>',
        context: '<h2>当前记录</h2><p>已登记 ' + categories.read().length + ' 项分类</p>',
      });
    },
  };

  window.Pages['admin-list'] = {
    render: function () {
      return pages.list({
        title: '业务分类',
        filters: '<form class="admin-row" id="admin-category-filter">' +
          '<label>分类名称<input name="name"></label>' +
          '<button class="btn btn-primary" type="button" id="admin-category-query">查询</button>' +
          '<button class="btn" type="reset">重置</button></form>',
        toolbar: '<a class="btn btn-primary" href="#page=admin-edit" data-route="admin-edit">新建分类</a>',
        table: '<table><thead><tr><th>编号</th><th>分类名称</th><th>状态</th><th>操作</th></tr></thead>' +
          '<tbody id="admin-category-results"></tbody></table>' +
          '<dialog class="admin-drawer" aria-labelledby="admin-category-dialog-title">' +
            '<h2 id="admin-category-dialog-title">分类详情</h2><div id="admin-category-detail"></div>' +
            '<button class="btn" type="button" id="admin-category-close">关闭详情</button>' +
          '</dialog>',
        pagination: '<output id="admin-category-count"></output>' +
          '<button class="btn" type="button" id="admin-category-prev">上一页</button>' +
          '<button class="btn" type="button" id="admin-category-next">下一页</button>',
      });
    },
    init: function () {
      var form = document.getElementById('admin-category-filter');
      var results = document.getElementById('admin-category-results');
      var count = document.getElementById('admin-category-count');
      var previous = document.getElementById('admin-category-prev');
      var next = document.getElementById('admin-category-next');
      var detail = document.getElementById('admin-category-detail');
      var dialog = detail.closest('dialog');
      var rows = categories.read();
      var filtered = rows;
      var current = 0;
      var pageSize = 4;

      function draw() {
        var visible = filtered.slice(current * pageSize, (current + 1) * pageSize);
        results.innerHTML = visible.length ? visible.map(function (row, position) {
          return '<tr><td>' + escape(row.id) + '</td><td>' + escape(row.name) +
            '</td><td>' + escape(row.status) + '</td><td><button class="btn" type="button" data-admin-detail="' +
            position + '">查看详情</button></td></tr>';
        }).join('') : '<tr><td class="admin-empty" colspan="4">暂无符合条件的分类</td></tr>';
        count.value = '共 ' + filtered.length + ' 条';
        previous.disabled = current === 0;
        next.disabled = (current + 1) * pageSize >= filtered.length;
      }

      function query() {
        var keyword = form.elements.name.value.trim();
        filtered = rows.filter(function (row) { return row.name.includes(keyword); });
        current = 0;
        draw();
      }

      form.addEventListener('submit', function (event) { event.preventDefault(); });
      form.elements.name.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          query();
        }
      });
      document.getElementById('admin-category-query').addEventListener('click', query);
      document.getElementById('admin-category-close').addEventListener('click', function () { dialog.close(); });
      form.addEventListener('reset', function () { filtered = rows; current = 0; draw(); });
      previous.addEventListener('click', function () { if (current) { current -= 1; draw(); } });
      next.addEventListener('click', function () { if (!next.disabled) { current += 1; draw(); } });
      results.addEventListener('click', function (event) {
        var button = event.target.closest('[data-admin-detail]');
        if (!button) return;
        var row = filtered[current * pageSize + Number(button.dataset.adminDetail)];
        detail.textContent = row.name + ' · ' + row.status;
        dialog.showModal();
      });
      draw();
    },
  };

  window.Pages['admin-edit'] = {
    render: function () {
      return pages.editDetail({
        title: '新建业务分类',
        form: '<form class="admin-fields" id="admin-category-form">' +
          '<label>分类名称<input name="name" required maxlength="50"></label>' +
          '<label>状态<select name="status"><option>启用</option><option>停用</option></select></label>' +
          '<p class="admin-span-row admin-status" id="admin-category-feedback" role="status"></p></form>',
        actions: '<a class="btn" href="#page=admin-list" data-route="admin-list">返回列表</a>' +
          '<button class="btn btn-primary" type="submit" form="admin-category-form">保存</button>',
      });
    },
    init: function () {
      var form = document.getElementById('admin-category-form');
      var feedback = document.getElementById('admin-category-feedback');
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var name = form.elements.name.value.trim();
        try {
          if (!name) throw new Error('请输入分类名称。');
          categories.save({ name: name, status: form.elements.status.value });
          feedback.classList.remove('admin-error');
          feedback.textContent = '已保存：' + name;
        } catch (error) {
          feedback.classList.add('admin-error');
          feedback.textContent = error.message;
        }
      });
    },
  };
})();
