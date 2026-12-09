const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const nodes = new Map();
const listeners = {};
const node = id => {
  if (!nodes.has(id)) nodes.set(id, { innerHTML: '', classList: { toggle() {} }, querySelector() { return null; } });
  return nodes.get(id);
};
const context = vm.createContext({
  document: { getElementById: node, addEventListener(type, callback) { (listeners[type] ||= []).push(callback); } },
  window: { addEventListener() {} },
  location: { hash: '#/hrv', search: '' },
  localStorage: { getItem() { return null; }, setItem() {} },
  URLSearchParams,
});
vm.runInContext(source.replace("  const initial=location.hash", "  globalThis.api={state,renderHrvSource,metricPageLayout,selectedSource,showDetail,assessmentTier,mentalAssessmentScale}; return;\n  const initial=location.hash"), context);
const api = context.api;
api.state.route = 'hrv';
const labels = ['精神压力', '情绪波动', '压抑指数', '疲劳指数'];
assert.deepEqual([0,29.9,30,59.9,60,100].map(value=>api.assessmentTier(api.mentalAssessmentScale,value)),[0,0,1,1,2,2]);
function section(html) {
  const match = html.match(/<div class="surface chart-card[^"]*mental-assessment-card[\s\S]*?(?=<div class="section-title">全部数据)/);
  assert.ok(match, 'HRV renders psychological assessment immediately before all data');
  return match[0];
}
function points(html) { return [...html.matchAll(/data-detail="([^"]+)"/g)].map(match => match[1]); }
function clickMetric(key) {
  const target = { closest(selector) { return selector === '[data-mental-assessment-metric]' ? { dataset: { mentalAssessmentMetric: key } } : null; } };
  listeners.click.forEach(callback => callback({ target }));
}

const originalHrvMetric = api.state.hrvMetric;
for (const [index, key] of ['stress', 'mood', 'depression', 'fatigue'].entries()) {
  clickMetric(key);
  const html = section(api.metricPageLayout(api.renderHrvSource(), 'hrv'));
  assert.ok(html.includes('<h2>心理健康评估</h2>'));
  labels.forEach(label => assert.ok(html.includes(label)));
  assert.match(html, new RegExp(`aria-selected="true"[^>]*data-mental-assessment-metric="${key}"`));
  assert.ok(html.includes(`aria-label="${labels[index]}趋势"`));
  assert.match(html, /class="reference-range-band"[^>]+aria-label="参考范围 0–30"/);
  assert.doesNotMatch(html, /mental-assessment-guide|参考范围 0–30%/);
  const encoded = points(html);
  assert.equal(new Set(encoded).size, 6, 'day view has six assessment times');
  const times = [...new Set(encoded.map(value => JSON.parse(decodeURIComponent(value)).time.slice(-5)))].sort();
  assert.deepEqual(times, ['02:00', '06:00', '10:00', '14:00', '18:00', '22:00'], 'mental assessment follows the fixed heart assessment schedule');
  api.showDetail(encoded[0]);
  const detail = node('sheet-root').innerHTML;
  labels.forEach(label => assert.ok(detail.includes(label), 'measurement detail includes all four indices'));
  assert.ok(detail.includes('心理健康评估'));
  assert.doesNotMatch(detail, /class="legend"/);
  const point = JSON.parse(decodeURIComponent(encoded[0]));
  assert.ok(detail.includes(`${point.time}<span>·</span>`), 'detail uses full date and time followed by source separator');
  assert.match(point.value, /^\d+%$/);
  assert.equal((detail.match(/<small>%<\/small>/g)||[]).length,4);
  assert.equal((detail.match(/--range-low:30%;--range-high:60%;--range-color-1:#62CBA5;--range-color-2:#F4CB65;--range-color-3:#F17D88/g)||[]).length,4);
  assert.equal((detail.match(/<small>参考范围 0–30%<\/small>/g)||[]).length,4);
}
clickMetric('depression');
const afternoonPoint = points(section(api.renderHrvSource())).find(encoded=>JSON.parse(decodeURIComponent(encoded)).time.endsWith('14:00'));
assert.equal(JSON.parse(decodeURIComponent(afternoonPoint)).value,'28%');
api.showDetail(afternoonPoint);
assert.match(node('sheet-root').innerHTML,/压抑指数 <span class="assessment-tier-badge" data-tone="good">平稳<\/span>/);
assert.equal(api.state.hrvMetric, originalHrvMetric || 'sdnn', 'assessment tabs do not change HRV metric');
for (const range of ['week', 'month']) {
  api.state.ranges.hrv = range;
  const html = section(api.renderHrvSource());
  const encoded = points(html);
  assert.ok(encoded.length > 0, 'period view includes daily ranges');
  assert.match(JSON.parse(decodeURIComponent(encoded[0])).value, /^\d+–\d+%$/);
  api.showDetail(encoded[0]);
  labels.forEach(label => assert.ok(node('sheet-root').innerHTML.includes(label)));
  assert.equal((node('sheet-root').innerHTML.match(/class="assessment-day-range-end"/g)||[]).length,8);
}
api.state.periodOffsets.hrv = { month: -12 };
assert.equal(points(section(api.renderHrvSource())).length, 0, 'empty period does not fabricate points');
api.state.periodOffsets.hrv = {};
api.state.sourceSettings.priorities.hrv = ['苹果健康', ...api.state.sourceSettings.priorities.hrv.filter(name => name !== '苹果健康')];
const external = section(api.renderHrvSource());
assert.equal(points(external).length, 0, 'third-party source has no device assessment');
assert.ok(external.includes('仅支持好络维设备'));
api.state.sourceSettings.deviceInstances = [];
api.state.sourceSettings.authorized = {};
api.state.sourceSettings.historicalPlatforms = {};
assert.equal(points(section(api.renderHrvSource())).length, 0, 'no connected source keeps empty assessment');
console.log('mental assessment rendering, tabs, period ranges, details and empty states passed');
