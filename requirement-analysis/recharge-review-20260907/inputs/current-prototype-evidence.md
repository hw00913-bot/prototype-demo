# 当前原型只读证据（SRC-023）

- 基线提交：06e8fdb1944f05d1eb2583ff456504d1a24920b7
- 采集时间：2026-09-07T10:11:33+08:00
- 原样提取的代码片段，只证明当前原型现状，不是业务授权或生产接口事实。
- 流水实际写入auth.displayName（角色显示名），而账号信息中的username是独立字段；需要统一当前登录账号身份来源，不能只替换标题或硬编码。
- 新筛选需真实作用于结果与总数，不止添加控件。

## js/pages/sys-tenant.js:1067–1095

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text
  function render() {
    return '<div class="scene-list-page tenant-page">' +
      '<div class="tenant-list-content">' +
        '<div class="tenant-list-header">' +
          '<div class="tenant-list-title"><span>租户管理</span></div>' +
          '<div class="tenant-list-desc">管理每个租户的信息。</div>' +
        '</div>' +
        '<div class="filter-bar" style="margin-bottom:16px;">' +
          '<div class="filter-item"><label>租户名称：</label><input type="text" class="filter-input" placeholder="请输入" style="width:210px;"></div>' +
          '<div class="btn-group"><button class="btn btn-default" onclick="resetFilter(this.closest(\'.tenant-page\'))">重置</button><button class="btn btn-primary" onclick="doQuery()">查询</button></div>' +
        '</div>' +
        '<div class="tenant-list-card">' +
          '<div class="tenant-list-tools">' +
            '<button class="btn btn-default" onclick="window.Pages[\'sys-tenant\'].exportTenantBilling()" style="height:34px;padding:0 16px;">导出</button>' +
            (canManageTenantBilling() ? '<button class="btn btn-primary" data-anno="tenant-create-entry" data-anno-page="sys-tenant" data-anno-label="新建租户" data-anno-kind="action" data-anno-fields="FLD-001,FLD-002,FLD-003" onclick="window.Pages[\'sys-tenant\'].openCreateTenantModal()" style="height:34px;padding:0 16px;">+ 新建</button>' : '') +
            '<span class="biz-icon-btn" onclick="doRefresh()" title="刷新">&#x21bb;</span>' +
            '<span class="biz-icon-btn" onclick="showToast(\'设置功能开发中\',\'info\')" title="设置">&#x2699;</span>' +
          '</div>' +
          '<div class="table-container">' +
            '<table class="data-table tenant-native-table" data-anno="tenant-iteration-list" data-anno-page="sys-tenant" data-anno-label="租户标记与统一分钟池列表" data-anno-kind="table" data-anno-fields="FLD-001,FLD-002,FLD-003,FLD-006,FLD-007,FLD-008,FLD-021,FLD-022">' +
              '<thead><tr>' +
                '<th>序号</th><th>租户名称</th><th data-anno="tenant-commercial-flag-column" data-anno-page="sys-tenant" data-anno-label="商用或试用标记" data-anno-kind="field" data-anno-fields="FLD-003">商用/试用</th><th>服务状态</th><th>有效期</th><th>可用分钟</th><th>冻结分钟</th><th>租户类型</th><th>租户 id</th><th>描述</th><th>状态</th><th>更新人</th><th>更新时间</th><th>操作</th>' +
              '</tr></thead>' +
              '<tbody>' + renderRows() + '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="tenant-pagination">第 1-' + getTenantRows().length + ' 条/总共 ' + getTenantRows().length + ' 条&nbsp;&nbsp; &lt; <span>1</span> &gt;</div>' +
        '</div>' +
      '</div>' +
```

## js/pages/sys-tenant.js:1240–1283

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text

  function formatRecordMoney(value) {
    return value == null ? '—' : '¥' + Number(value).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function renderInternalRechargeRows(profile) {
    var records = (getRechargeIteration().rechargeRecords || []).filter(function (item) { return String(item.tenantId) === String(profile.id); });
    if (!records.length) return '<tr><td colspan="12"><div class="tenant-record-empty">暂无内部充值记录</div></td></tr>';
    return records.map(function (item) {
      return '<tr>' +
        '<td><strong>' + item.internalNo + '</strong></td>' +
        '<td>' + item.productName + '</td>' +
        '<td>' + item.quantity + '</td>' +
        '<td>' + formatRecordMoney(item.price) + '</td>' +
        '<td>' + item.actualDurationDays + ' 天</td>' +
        '<td>' + formatWholeMinutes(item.actualCreditMinutes) + '</td>' +
        '<td>' + Number(item.beforeValue).toLocaleString('zh-CN') + ' → ' + Number(item.afterValue).toLocaleString('zh-CN') + ' ' + item.valueUnit + '</td>' +
        '<td>' + item.operatorName + '</td>' +
        '<td>' + item.operatedAt + '</td>' +
        '<td class="tenant-record-reason">' + (item.reason || '使用默认值') + '</td>' +
        '<td>' + rechargeStatusTag(item.status) + '</td>' +
      '</tr>';
    }).join('');
  }

  function renderIterationAdjustmentRows(profile) {
    var records = (getRechargeIteration().adjustmentRecords || []).filter(function (item) { return String(item.tenantId) === String(profile.id); });
    if (!records.length) return '<tr><td colspan="10"><div class="tenant-record-empty">暂无手工调整流水</div></td></tr>';
    return records.map(function (item) {
      var directionText = item.direction === 'increase' ? '调增' : '调减';
      var targetText = item.target === 'duration_days' ? '使用时长' : '可用分钟';
      return '<tr>' +
        '<td><strong>' + item.adjustmentNo + '</strong></td>' +
        '<td><span class="tenant-adjust-direction ' + item.direction + '">' + directionText + '</span></td>' +
        '<td>' + targetText + '</td>' +
        '<td>' + Number(item.value).toLocaleString('zh-CN') + ' ' + item.valueUnit + '</td>' +
        '<td>' + Number(item.beforeValue).toLocaleString('zh-CN') + ' → ' + Number(item.afterValue).toLocaleString('zh-CN') + ' ' + item.valueUnit + '</td>' +
        '<td>' + item.reason + '</td>' +
        '<td>' + item.operatorName + '</td>' +
        '<td>' + item.operatedAt + '</td>' +
        '<td>' + rechargeStatusTag(item.status) + '</td>' +
      '</tr>';
    }).join('');
  }
```

## js/pages/sys-tenant.js:1447–1488

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text
    }
    if (!rechargeTypesForProfile(profile).includes(productType)) {
      showToast(rechargeTypeMismatchMessage(profile), 'error');
      return;
    }
    var isPack = productType === 'call_credit_pack';
    var defaults = rechargeDefaults(profile, productType, 1);
    var entitlement = profile.entitlement || {};
    var now = parseIterationDate(getRechargeIteration().simulatedNow);
    var expires = parseIterationDate(entitlement.expiresAt);
    var standardBlocked = !isPack && entitlement.status === 'active' && Number.isFinite(expires.getTime()) && expires > now;
    var packBlocked = isPack && entitlement.status !== 'active';
    var blockedText = standardBlocked
      ? ('当前服务套餐已开通且尚未到期。' + (profile.commercialFlag === 'commercial' ? '可购买话费充值包增加分钟。' : '如需调整时长或分钟，可使用手工调整。'))
      : (packBlocked ? '话费充值包仅能在服务有效期内购买，当前租户不可生效。' : '');
    var effectiveAt = isPack ? entitlement.effectiveAt : getRechargeIteration().simulatedNow;
    var expiresAt = isPack ? entitlement.expiresAt : addIterationDays(effectiveAt, defaults.durationDays);
    var html = '' +
      '<div class="modal-overlay recharge-form-backdrop" id="rechargeFormBackdrop" onclick="window.Pages[\'sys-tenant\'].closeRechargeForm(event)">' +
        '<div class="recharge-form-modal" id="rechargeFormModal" data-tenant-id="' + profile.id + '" data-anno="recharge-product-form" data-anno-page="sys-tenant" data-anno-label="套餐开通与话费充值表单" data-anno-kind="region" data-anno-fields="FLD-010,FLD-011,FLD-012,FLD-013,FLD-014,FLD-015,FLD-016,FLD-017,FLD-018,FLD-019" onclick="event.stopPropagation()">' +
          '<div class="tenant-form-modal-header"><div><div class="tenant-form-modal-title">新增充值</div><div class="recharge-form-subtitle">' + profile.name + ' · ' + profile.id + '</div></div><button class="tenant-form-modal-close" onclick="window.Pages[\'sys-tenant\'].closeRechargeForm()">✕</button></div>' +
          '<div class="recharge-form-body">' +
            (blockedText ? '<div class="recharge-blocked-notice">' + blockedText + '</div>' : '') +
            '<div class="recharge-field" data-anno="recharge-type-field" data-anno-page="sys-tenant" data-anno-label="充值类型" data-anno-kind="region" data-anno-fields="FLD-010"><label>充值类型</label><div class="tenant-radio-group">' +
              rechargeTypesForProfile(profile).map(function (type) {
                return '<label class="tenant-radio-label"><input type="radio" name="rechargeProductType" value="' + type + '"' + (productType === type ? ' checked' : '') + ' onchange="window.Pages[\'sys-tenant\'].openRechargeForm(this.value)"> ' + getRechargeIteration().products[type].name + '</label>';
              }).join('') +
            '</div></div>' +
            '<div class="recharge-form-grid">' +
              '<div class="recharge-field" data-anno="recharge-price-field" data-anno-page="sys-tenant" data-anno-label="实际套餐价格" data-anno-kind="region" data-anno-fields="FLD-011,FLD-028,FLD-050"><label for="rechargePrice">套餐价格（本次总价）</label><div class="recharge-input-unit"><input id="rechargePrice" type="number" min="0" step="0.01" value="' + defaults.price.toFixed(2) + '" data-default-price="' + defaults.price + '" oninput="window.Pages[\'sys-tenant\'].updateRechargePreview(false)"><span>元</span></div><small>默认总价 <b id="rechargeDefaultPrice">' + formatRecordMoney(defaults.price) + '</b>，可手工编辑</small></div>' +
              '<div class="recharge-field" id="rechargeQuantityField" data-anno="recharge-quantity-field" data-anno-page="sys-tenant" data-anno-label="充值包数量" data-anno-kind="region" data-anno-fields="FLD-012" style="display:' + (isPack ? 'block' : 'none') + '"><label>购买数量</label><div class="recharge-input-unit"><input id="rechargeQuantity" type="number" min="1" step="1" value="1" oninput="window.Pages[\'sys-tenant\'].updateRechargePreview(true)"><span>包</span></div><small>每包默认 3,500 分钟</small></div>' +
              '<div class="recharge-field" data-anno="recharge-duration-field" data-anno-page="sys-tenant" data-anno-label="实际使用时长" data-anno-kind="region" data-anno-fields="FLD-013,FLD-014"><label>实际使用时长</label><div class="recharge-input-unit"><input id="rechargeActualDays" type="number" min="1" step="1" value="' + defaults.durationDays + '" oninput="window.Pages[\'sys-tenant\'].updateRechargePreview(false)"><span>天</span></div><small>默认值：<b id="rechargeDefaultDays">' + defaults.durationDays + '</b> 天，可手工编辑</small></div>' +
              '<div class="recharge-field" data-anno="recharge-minutes-field" data-anno-page="sys-tenant" data-anno-label="实际入账分钟" data-anno-kind="region" data-anno-fields="FLD-015,FLD-016"><label>实际入账分钟</label><div class="recharge-input-unit"><input id="rechargeActualMinutes" type="number" min="1" step="1" value="' + defaults.creditMinutes + '" oninput="window.Pages[\'sys-tenant\'].updateRechargePreview(false)"><span>分钟</span></div><small>默认值：<b id="rechargeDefaultMinutes">' + defaults.creditMinutes + '</b> 分钟，可手工编辑</small></div>' +
            '</div>' +
            '<div class="recharge-field" data-anno="recharge-reason-field" data-anno-page="sys-tenant" data-anno-label="充值偏离原因" data-anno-kind="region" data-anno-fields="FLD-017"><label>调整原因 <em id="rechargeReasonRequired" class="recharge-required-mark"></em></label><textarea id="rechargeDeviationReason" rows="3" placeholder="实际价格、天数或分钟偏离默认值时必填" oninput="window.Pages[\'sys-tenant\'].updateRechargePreview(false)"></textarea></div>' +
            '<div class="recharge-preview" data-anno="recharge-effect-preview" data-anno-page="sys-tenant" data-anno-label="充值生效预览" data-anno-kind="region" data-anno-fields="FLD-018,FLD-019,FLD-020,FLD-021"><div><span>预计生效</span><strong id="rechargePreviewEffective">' + (effectiveAt || '—') + '</strong></div><div><span>预计失效</span><strong id="rechargePreviewExpires">' + (expiresAt || '—') + '</strong></div><div><span>分钟变化</span><strong id="rechargePreviewMinutes">' + formatWholeMinutes(profile.unifiedMinutePool.availableMinutes) + ' → ' + formatWholeMinutes(profile.unifiedMinutePool.availableMinutes + defaults.creditMinutes) + '</strong></div></div>' +
            renderProductDescription(productType) +
            '<div class="recharge-validation" id="rechargeValidation" aria-live="polite"></div>' +
            '<div class="recharge-write-failure" id="rechargeWriteFailure" style="display:none;"><strong>写账失败，账户未发生变化</strong><span>请保留当前输入后重试。</span><button class="btn btn-default" onclick="window.Pages[\'sys-tenant\'].retryRechargeWrite()">重试写账</button></div>' +
          '</div>' +
          '<div class="tenant-form-modal-footer recharge-form-footer"><button class="recharge-demo-fail" onclick="window.Pages[\'sys-tenant\'].simulateRechargeWriteFailure()"' + (blockedText ? ' disabled' : '') + '>演示写账失败</button><span class="recharge-footer-spacer"></span><button class="btn btn-default" onclick="window.Pages[\'sys-tenant\'].closeRechargeForm()">取消</button><button class="btn btn-primary" id="rechargeSubmitButton" data-anno="recharge-submit-action" data-anno-page="sys-tenant" data-anno-label="确认充值并生成内部流水" data-anno-kind="action" data-anno-fields="FLD-014,FLD-016,FLD-017,FLD-024" onclick="window.Pages[\'sys-tenant\'].submitRechargeForm()"' + (blockedText ? ' disabled' : '') + '>确认充值</button></div>' +
        '</div>' +
```

## js/pages/sys-tenant.js:1558–1577

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text
  }

  function validateRechargeForm(data) {
    var errors = [];
    if (!Object.prototype.hasOwnProperty.call(getRechargeIteration().products, data.productType)) errors.push('请选择有效的充值类型');
    if (!rechargeTypesForProfile(data.profile).includes(data.productType)) errors.push(rechargeTypeMismatchMessage(data.profile));
    if (!isPositiveInteger(data.quantity)) errors.push('购买数量必须为大于 0 的整数');
    if (!isPositiveInteger(data.actualDurationDays)) errors.push('实际使用时长必须为大于 0 的整数');
    if (!isPositiveInteger(data.actualCreditMinutes)) errors.push('实际入账分钟必须为大于 0 的整数');
    if (!/^\d+(\.\d{1,2})?$/.test(data.priceText) || !Number.isFinite(data.actualPrice) || data.actualPrice < 0) errors.push('套餐价格须为不小于 0 的金额，最多保留两位小数');
    var deviated = data.actualDurationDays !== data.defaults.durationDays || data.actualCreditMinutes !== data.defaults.creditMinutes || data.actualPrice !== data.defaults.price;
    if (deviated && !data.reason) errors.push('实际值偏离默认值时必须填写调整原因');
    if (data.productType === 'call_credit_pack') {
      if (!data.profile || data.profile.entitlement.status !== 'active') errors.push('话费充值包仅能在服务有效期内购买');
      if (data.actualDurationDays > remainingServiceDays(data.profile)) errors.push('充值包使用时长不能超过当前服务剩余天数');
    }
    if (data.productType !== 'call_credit_pack' && data.profile && data.profile.entitlement.status === 'active' && remainingServiceDays(data.profile) > 0) errors.push('当前服务套餐已生效，请勿重复开通');
    return errors;
  }

```

## js/pages/sys-tenant.js:1608–1620

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text
    var product = getRechargeIteration().products[data.productType];
    var record = {
      internalNo: nextInternalRechargeNo(), tenantId: profile.id, tenantName: profile.name,
      productType: data.productType, productName: product.name, quantity: data.quantity,
      price: data.actualPrice, defaultPrice: data.defaults.price, actualDurationDays: data.actualDurationDays,
      actualCreditMinutes: data.actualCreditMinutes, beforeValue: beforeValue, afterValue: afterValue,
      valueUnit: '分钟', operatorName: window.getDemoAuth().displayName,
      operatedAt: now, reason: data.reason || '使用默认值', status: 'effective'
    };
    getRechargeIteration().rechargeRecords.unshift(record);
    return record;
  }

```

## js/pages/sys-tenant.js:1670–1678

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text
  function adjustmentUnit(target) {
    return target === 'duration_days' ? '天' : '分钟';
  }

  function adjustmentMaxDecrease(profile, target) {
    var current = adjustmentCurrentValue(profile, target);
    return Math.max(0, current);
  }

```

## js/pages/sys-tenant.js:1817–1844

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text
    var before = adjustmentCurrentValue(profile, data.target);
    var after = data.direction === 'decrease' ? before - data.value : before + data.value;
    var frozenBefore = Number(profile.unifiedMinutePool.frozenMinutes || 0);
    if (data.target === 'available_minutes') {
      profile.unifiedMinutePool.availableMinutes = after;
    } else {
      profile.entitlement.durationDays = after;
      profile.entitlement.expiresAt = addIterationDays(profile.entitlement.expiresAt || getRechargeIteration().simulatedNow, data.direction === 'decrease' ? -data.value : data.value);
      var serviceExpired = after === 0 || parseIterationDate(profile.entitlement.expiresAt) <= parseIterationDate(getRechargeIteration().simulatedNow);
      profile.entitlement.status = !profile.entitlement.effectiveAt ? 'not_opened' : (serviceExpired ? 'expired' : 'active');
      if (profile.usageState !== 'error') {
        if (profile.entitlement.status === 'expired') profile.usageState = 'expired';
        else if (profile.usageState === 'expired') profile.usageState = 'loaded';
      }
    }
    profile.unifiedMinutePool.accountVersion = profile.id.slice(-4) + '-MP-' + String(Date.now()).slice(-6);
    var unit = adjustmentUnit(data.target);
    var record = {
      adjustmentNo: nextAdjustmentNo(), tenantId: profile.id, tenantName: profile.name,
      direction: data.direction, target: data.target, value: data.value,
      beforeValue: before, afterValue: after, valueUnit: unit, reason: data.reason,
      operatorName: window.getDemoAuth().displayName,
      operatedAt: getRechargeIteration().simulatedNow,
      accountVersion: profile.unifiedMinutePool.accountVersion,
      frozenMinutesBefore: frozenBefore, frozenMinutesAfter: profile.unifiedMinutePool.frozenMinutes,
      status: 'effective'
    };
    getRechargeIteration().adjustmentRecords.unshift(record);
```

## js/pages/sys-tenant.js:2490–2500

文件SHA-256：12bad543ad9bc44eceb91352efe187e64194f3703c41b880bdb613e176f4d086

```text
              '</div>' +
            '</div>' +
            '<div class="tenant-form-row">' +
              '<label class="tenant-form-label">租户类型：</label>' +
              '<div class="tenant-form-control">' +
                '<div class="tenant-radio-group">' +
                  '<label class="tenant-radio-label"><input type="radio" name="tenantFormType" value="总部"' + (isHq ? ' checked' : '') + '> 总部</label>' +
                  '<label class="tenant-radio-label"><input type="radio" name="tenantFormType" value="门店"' + (isStore ? ' checked' : '') + '> 门店</label>' +
                '</div>' +
              '</div>' +
            '</div>' +
```

## js/pages/usage.js:101–118

文件SHA-256：cda58311823b993b89d4dcb0fd33f1f1b31d9169b297e906f26f27acf882a3b1

```text
    var daily = getDailySummary(tenant.id, date);
    if (!daily) return renderTaskDetailState(tenant, date, 'empty', '所选日期没有当前租户的日汇总记录，未生成伪任务数据。');
    if (getTaskDetailState(tenant.id, date) === 'error') return renderTaskDetailState(tenant, date, 'error', '当前为异常演示状态，未返回或拼接其他租户任务。');
    var tasks = (((getData().taskUsage || {})[tenant.id] || {})[date]) || [];
    if (!tasks.length) return renderTaskDetailState(tenant, date, 'empty', '该日没有可展示的已结算任务记录。');
    var total = tasks.reduce(function (sum, item) { return sum + Number(item.consumedMinutes || 0); }, 0);
    var consistent = total === Number(daily.dailyConsumedMinutes || 0);
    var rows = tasks.map(function (item) {
      return '<tr><td><strong>' + item.taskId + '</strong></td><td>' + item.taskName + '</td><td><span class="usage-model-tag">' + item.modelType + '</span></td><td>' + Number(item.connectedCalls || 0).toLocaleString('zh-CN') + '</td><td>' + Number(item.unconnectedCalls || 0).toLocaleString('zh-CN') + '</td><td><strong>' + formatMinutes(item.consumedMinutes) + '</strong></td></tr>';
    }).join('');
    return '<div class="usage-page usage-task-detail-page" data-anno="usage-task-detail" data-anno-page="usage" data-anno-label="每日任务分钟消耗明细" data-anno-kind="region" data-anno-fields="FLD-002,FLD-004,FLD-041,FLD-043,FLD-044,FLD-045,FLD-046">' +
      '<div class="usage-detail-toolbar"><button class="usage-back-link" data-anno="usage-detail-back" data-anno-page="usage" data-anno-label="返回按日使用明细" data-anno-kind="action" data-anno-fields="FLD-041" onclick="window.Pages.usage.backToDailyList()">← 返回使用情况</button></div>' +
      '<div class="usage-page-header"><span>使用情况 / 任务明细</span><h1>' + date + ' 任务分钟消耗</h1><p>仅展示当前登录租户当日已结算任务。</p></div>' +
      '<div class="usage-detail-context"><div><span>当前租户</span><strong>' + tenant.name + '</strong><small>' + tenant.id + '</small></div><div><span>日期</span><strong>' + date + '</strong></div><div><span>一级日汇总</span><strong>' + formatMinutes(daily.dailyConsumedMinutes) + '</strong></div></div>' +
      (!consistent ? '<div class="usage-data-mismatch" data-anno="usage-task-mismatch" data-anno-page="usage" data-anno-label="任务合计与日汇总不一致" data-anno-kind="region" data-anno-fields="FLD-042,FLD-045,FLD-046">数据异常：任务合计 ' + formatMinutes(total) + '，与一级日汇总 ' + formatMinutes(daily.dailyConsumedMinutes) + ' 不一致。页面不会静默修正。</div>' : '') +
      '<section class="usage-daily-card usage-task-card"><div class="usage-section-heading"><div><h2>任务消耗明细</h2><p>已接通不足 1 分钟按 1 分钟计量，未接通不消耗分钟。</p></div><span>' + tasks.length + ' 个任务</span></div>' +
        '<div class="usage-table-wrap" data-anno="usage-task-table" data-anno-page="usage" data-anno-label="任务分钟消耗列表" data-anno-kind="region" data-anno-fields="FLD-043,FLD-044,FLD-045"><table class="usage-table usage-task-table"><thead><tr><th>任务 ID</th><th>任务名称</th><th>模型</th><th>已接通</th><th>未接通</th><th>消耗分钟</th></tr></thead><tbody>' + rows + '</tbody><tfoot><tr data-anno="usage-task-total" data-anno-page="usage" data-anno-label="任务分钟当日合计" data-anno-kind="status" data-anno-fields="FLD-042,FLD-045,FLD-046"><td colspan="5">当日合计 <small>' + (consistent ? '与一级日汇总一致' : '数据异常') + '</small></td><td><strong>' + formatMinutes(total) + '</strong></td></tr></tfoot></table></div>' +
      '</section></div>';
```

## js/app.js:10–38

文件SHA-256：c2d513be66f3627d2de62bf4376253cff7383b22f43f49ddec8432948fa73a06

```text
  var CurrentUser = {
    avatar: defaultAvatarSvg,
    username: 'super-product',
    nickname: '产品-超管',
    phone: '15975585393',
    password: '',
    tenantRole: '超级管理组-超级管理员'
  };

  function getDemoAuth() {
    var data = window.MockRechargeIteration || {};
    return data.authContexts && data.authContexts[data.activeAuthKey] || null;
  }

  function refreshDemoAuthUI() {
    var auth = getDemoAuth();
    var usageEntry = document.getElementById('usageEntry');
    var roleSelect = document.getElementById('demoAuthSelect');
    var userName = document.querySelector('#userRoleTrigger .user-name');
    var canViewUsage = !!(auth && auth.role === 'tenant_user' && auth.currentTenantId);
    if (usageEntry) usageEntry.style.display = canViewUsage ? 'flex' : 'none';
    if (roleSelect && window.MockRechargeIteration) roleSelect.value = window.MockRechargeIteration.activeAuthKey;
    if (userName && auth) userName.textContent = auth.displayName;
    if (auth) {
      CurrentUser.nickname = auth.displayName;
      CurrentUser.tenantRole = auth.role + (auth.currentTenantId ? ' · ' + auth.currentTenantId : '');
    }
  }

```

## mock/data.js:798–853

文件SHA-256：1e5c847a609083ac9e57e3ef0be06531856b5aae5f95a105522405c0d64940de

```text
    },
    rechargeAdmin: {
      id: 'AUTH-RECHARGE-01',
      displayName: '其他管理员',
      role: 'recharge_admin',
      currentTenantId: '2054073731284819970',
      accessibleTenantIds: ['2054073731284819970']
    },
    superAdmin: {
      id: 'AUTH-SUPER-01',
      displayName: '超级管理员',
      role: 'super_admin',
      currentTenantId: null,
      accessibleTenantIds: ['*']
    }
  },
  activeAuthKey: 'superAdmin',

  rechargeRecords: [
    {
      internalNo: 'RC202609010001', tenantId: '2054082200233445566', tenantName: '海南儋州海星店',
      productType: 'standard_annual', productName: '标准版年包', quantity: 1, price: 5000,
      actualDurationDays: 365, actualCreditMinutes: 10000,
      beforeValue: 0, afterValue: 10000, valueUnit: '分钟', operatorName: '超级管理员',
      operatedAt: '2026-09-01 09:00:00', reason: '使用默认值', status: 'effective'
    },
    {
      internalNo: 'RC202608260002', tenantId: '2054080803329462274', tenantName: '重庆东风南方渝兴',
      productType: 'call_credit_pack', productName: '话费充值包', quantity: 2, price: 2000,
      actualDurationDays: 289, actualCreditMinutes: 7000,
      beforeValue: 21500, afterValue: 28500, valueUnit: '分钟', operatorName: '超级管理员',
      operatedAt: '2026-08-26 14:32:18', reason: '使用默认值', status: 'effective'
    },
    {
      internalNo: 'RC202608010003', tenantId: '2054073731284819970', tenantName: '重庆东风南方渝发',
      productType: 'trial_package', productName: '试用套餐', quantity: 1, price: 0, defaultPrice: 0,
      actualDurationDays: 120, actualCreditMinutes: 8000,
      beforeValue: 0, afterValue: 8000, valueUnit: '分钟', operatorName: '超级管理员',
      operatedAt: '2026-08-01 09:00:00', reason: '试运营周期按合同调整为 120 天、8,000 分钟', status: 'effective'
    }
  ],

  adjustmentRecords: [
    {
      adjustmentNo: 'ADJ202608280001', tenantId: '2054080803329462274', tenantName: '重庆东风南方渝兴',
      direction: 'increase', target: 'available_minutes', value: 500, beforeValue: 28000, afterValue: 28500,
      valueUnit: '分钟', reason: '活动补偿分钟', operatorName: '超级管理员', operatedAt: '2026-08-28 11:05:20',
      accountVersion: 'YX-MP-018', status: 'effective'
    },
    {
      adjustmentNo: 'ADJ202608150002', tenantId: '2054073731284819970', tenantName: '重庆东风南方渝发',
      direction: 'decrease', target: 'duration_days', value: 10, beforeValue: 130, afterValue: 120,
      valueUnit: '天', reason: '合同服务周期更正', operatorName: '超级管理员', operatedAt: '2026-08-15 16:18:03',
      accountVersion: 'YF-MP-007', status: 'effective'
    }
  ],
```
