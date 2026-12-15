// 统一看板按客户汇总意向，按接通会话汇总时长。各供应商提供各自的统计口径和标签。
window.CallAnalytics = (function () {
  'use strict';

  function profile(intentGrades) {
    const grades = intentGrades.map((name, i) => String.fromCharCode(65 + i) + ' (' + name + ')');
    return {
      names: intentGrades, options: grades, fallbacks: grades.slice(0, 2),
      levels: grades.slice(0, 2).map((tag, index) => ({ label: '意向等级' + (index + 1), tags: [tag] }))
    };
  }

  function percent(part, total) {
    return total ? Number((100 * part / total).toFixed(2)) + '%' : '0%';
  }

  function summarize({stats, customers, connected, levels, profile, focusTags}) {
    const grades = profile.options;
    const called = stats.called;
    // 一个号码只计一位客户。用最近一次接通的标签，按 A～F 的优先级确定环图归属。
    const counts = [0, 0, 0];
    const buckets = [...grades, '未标注'].map(label => ({ label, count: 0 }));
    const focus = new Map();
    for (const customer of customers) {
      if (!customer.latest) continue;
      const tags = customer.calls.findLast(call => call.connected)?.tags || [];
      const matched = grades.filter((grade, i) => tags.includes(profile.names[i]) || tags.includes(grade));
      const hits = levels.map(level => level.tags.some(tag => matched.includes(tag)));
      if (hits[0]) counts[0]++;
      if (hits[1]) counts[1]++;
      if (hits[0] || hits[1]) counts[2]++;
      buckets[matched.length ? grades.indexOf(matched[0]) : grades.length].count++;
      for (const tag of tags) {
        if (focusTags.includes(tag)) focus.set(tag, (focus.get(tag) || 0) + 1);
      }
    }

    const [count1, count2, count12] = counts;
    const [rate1, rate2, rate12] = counts.map(count => percent(count, called).slice(0, -1));
    const distribution = buckets.map(item => ({ ...item, rate: percent(item.count, called) }));
    const topics = [...focus].map(([name, count]) => ({ name, count, rate: percent(count, stats.answered) }))
      .sort((a, b) => b.count - a.count);
    const bars = ['0s-5s', '6s-10s', '11s-30s', '31s-60s', '61s-90s', '>90s'].map(label => ({ label, count: 0 }));
    const limits = [5, 10, 30, 60, 90, Infinity];
    for (const call of connected) bars[limits.findIndex(limit => call.seconds <= limit)].count++;
    const step = Math.max(1, Math.ceil(Math.max(...bars.map(bar => bar.count)) / 5));
    return { stats, intents: { count1, count2, count12, rate1, rate2, rate12 }, distribution, topics,
      duration: { max: step * 5, yAxis: [5, 4, 3, 2, 1, 0].map(n => n * step), bars } };
  }

  return { profile, percent, summarize };
})();
