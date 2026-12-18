(function () {
  'use strict';

  var key = 'loop02.admin-categories';
  var defaults = [
    { id: 1, name: '客户回访', status: '启用' },
    { id: 2, name: '售后预约', status: '启用' },
    { id: 3, name: '活动咨询', status: '停用' },
    { id: 4, name: '服务提醒', status: '启用' },
    { id: 5, name: '体验反馈', status: '启用' },
  ];

  function read() {
    try {
      var stored = JSON.parse(window.localStorage.getItem(key));
      return Array.isArray(stored) ? stored : defaults;
    } catch (error) {
      return defaults;
    }
  }

  window.AdminCategoryMock = {
    read: read,
    save: function (fields) {
      var rows = read();
      if (rows.some(function (row) { return row.name === fields.name; })) throw new Error('分类名称已存在。');
      var record = { id: rows.length + 1, name: fields.name, status: fields.status };
      window.localStorage.setItem(key, JSON.stringify(rows.concat([record])));
      return record;
    },
  };
})();
