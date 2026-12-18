(function () {
  'use strict';

  var currentPage = 'index';
  var renderedPage = null;
  var config = null;
  var projectionId = 'prototype-navigation-data';

  function showError(message) {
    var sidebar = document.getElementById('main-nav');
    if (sidebar) sidebar.textContent = message;
  }

  function loadConfig() {
    var projection = document.getElementById(projectionId);
    if (projection) {
      try {
        config = JSON.parse(projection.textContent);
        render();
        applyHashPage();
        window.addEventListener('hashchange', applyHashPage);
      } catch (error) {
        console.warn('Offline navigation projection is invalid:', error);
        showError('导航配置无法读取，请同步离线导航。');
      }
      return;
    }

    // Existing workspaces without an offline projection keep their HTTP flow.
    fetch('config/nav.json')
      .then(function (response) { return response.json(); })
      .then(function (loaded) {
        config = loaded;
        render();
      })
      .catch(function (error) {
        console.warn('Could not load config/nav.json:', error);
        showError('旧版导航读取失败。请通过本地 HTTP 服务打开此工作区。');
      });
  }

  function label(node, item) {
    if (item.icon) {
      var icon = document.createElement('span');
      icon.className = 'nav-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = item.icon;
      node.appendChild(icon);
    }
    var text = document.createElement('span');
    text.className = 'nav-label';
    text.textContent = item.label;
    node.appendChild(text);
  }

  function makeLink(item) {
    var link = document.createElement('a');
    link.className = 'nav-link';
    if (item.href) {
      var destination = new URL(item.href, window.location.href);
      if (['http:', 'https:', 'file:'].indexOf(destination.protocol) === -1) return null;
      link.setAttribute('href', item.href);
    } else {
      link.setAttribute('data-page', item.key);
      link.setAttribute('data-route', item.key);
      link.setAttribute('href', '#page=' + encodeURIComponent(item.key));
      link.addEventListener('click', function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.navigateTo(item.key);
      });
    }
    label(link, item);
    return link;
  }

  function buildTree(items, depth, keepParentPages) {
    var list = document.createElement('ul');
    list.className = depth === 0 ? 'nav-list nav-list--root' : 'nav-list nav-list--sub';
    items.forEach(function (item) {
      var row = document.createElement('li');
      row.className = 'nav-item';
      if (item.children && item.children.length) {
        var group = document.createElement('details');
        var title = document.createElement('summary');
        title.className = 'nav-link nav-link--group';
        var parentLink = item.href || (keepParentPages && pageDefinition(item.key)) ? makeLink(item) : null;
        if (parentLink) {
          row.appendChild(parentLink);
          title.textContent = '子菜单';
          title.setAttribute('aria-label', item.label + '的子菜单');
        } else {
          label(title, item);
        }
        group.appendChild(title);
        group.appendChild(buildTree(item.children, depth + 1, keepParentPages));
        row.appendChild(group);
      } else {
        var link = makeLink(item);
        if (!link) return;
        row.appendChild(link);
      }
      list.appendChild(row);
    });
    return list;
  }

  function render() {
    var sidebar = document.getElementById('main-nav');
    if (!sidebar || !config || !Array.isArray(config.menu)) return;
    // Standard admin groups organize leaf pages. Older menus can also register
    // a business page at the group key, so retain its link during migration.
    var keepParentPages = !document.querySelector('[data-rtl-region="app-shell"]');
    sidebar.replaceChildren(buildTree(config.menu, 0, keepParentPages));
    highlightCurrent();
  }

  function highlightCurrent() {
    var sidebar = document.getElementById('main-nav');
    if (!sidebar) return;
    sidebar.querySelectorAll('.nav-link[data-page]').forEach(function (link) {
      var active = link.getAttribute('data-page') === currentPage;
      link.classList.toggle('active', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
        for (var group = link.closest('details'); group; group = group.parentElement.closest('details')) {
          group.open = true;
        }
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function pageDefinition(key) {
    var registry = window.Pages;
    if (!registry || !Object.hasOwn(registry, key)) return null;
    var page = registry[key];
    return page && typeof page.render === 'function' ? page : null;
  }

  function renderPage(key) {
    var page = pageDefinition(key);
    var content = document.getElementById('app');
    if (!content || !page) return false;
    currentPage = key;
    content.innerHTML = page.render();
    if (typeof page.init === 'function') page.init();
    renderedPage = key;
    highlightCurrent();
    return true;
  }

  function applyHashPage() {
    var hash = window.location.hash;
    var params = new URLSearchParams(hash.slice(1));
    // Keep in-page anchors within the already rendered business view.
    if (hash && !params.has('page') && !params.has('delivery') && renderedPage) return;
    var key = params.get('page') || 'index';
    if (!pageDefinition(key)) key = 'index';
    if (key !== renderedPage) renderPage(key);
  }

  window.navigateTo = function (pageKey) {
    if (!renderPage(pageKey) || !document.getElementById(projectionId)) return;
    var hash = '#page=' + encodeURIComponent(pageKey);
    // Native fragment changes notify both the business and delivery views.
    if (window.location.hash !== hash) window.location.hash = hash;
  };

  window.getCurrentPage = function () { return currentPage; };
  window.getNavConfig = function () { return config; };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadConfig);
  } else {
    loadConfig();
  }
})();
