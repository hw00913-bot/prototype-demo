// 本地模拟后台核对。每个任务独立排程，页面切换不影响执行；空闲时不轮询。
window.createResultCheck = function (options) {
  'use strict';
  const { platform, taskId, active, check } = options;
  const interval = 1600;
  const retryDelays = [500, 1000, 2000];
  let timer = null;
  let running = false;
  let finalPending = false;
  let failures = 0;

  function arm(delay) {
    clearTimeout(timer);
    timer = setTimeout(run, delay);
  }

  async function run() {
    timer = null;
    running = true;
    try {
      await check();
      failures = 0;
    } catch (error) {
      failures++;
      if (failures > retryDelays.length) {
        // 演示环境仅记录运维事件，不把接口错误和重试动作交给业务人员。
        console.warn('外呼结果自动核对失败', platform, taskId, error.message);
      }
    } finally {
      running = false;
      if (finalPending) {
        finalPending = false;
        arm(180);
      } else if (failures) {
        if (failures <= retryDelays.length) arm(retryDelays[failures - 1]);
      } else if (active()) {
        arm(interval);
      }
    }
  }

  return function requestCheck(final = false) {
    if (running) {
      // 正在查的快照可能不含最后一批记录，结束事件不能因并发而丢失。
      if (final) finalPending = true;
      return;
    }
    if (timer !== null && !final) return;
    if (timer === null) failures = 0;
    arm(final ? 180 : interval);
  };
};
