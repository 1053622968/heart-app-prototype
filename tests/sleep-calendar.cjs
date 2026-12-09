const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const today = new Date(2026, 10, 30, 12);
class DemoDate extends Date {
  constructor(...args) {
    super(...(args.length ? args : [today.getTime()]));
  }
}

const context = vm.createContext({
  Date: DemoDate,
  document: { getElementById() { return {}; }, addEventListener() {} },
  window: { addEventListener() {} },
  localStorage: { getItem() { return null; }, setItem() {} },
});
const entry = '  const initial=location.hash';
assert.ok(source.includes(entry));
vm.runInContext(source.replace(entry, [
  '  globalThis.api={state,renderSleep,sleepDayContent,sleepTrend,sleepDemoNights,selectedSource,activityDateKey};',
  '  return;',
  entry,
].join('\n')), context);

const { state, renderSleep, sleepDayContent, sleepTrend, sleepDemoNights, selectedSource, activityDateKey } = context.api;
state.route = 'sleep';

function cell(html, date) {
  const match = html.match(new RegExp(`<(button|span)[^>]*data-sleep-calendar-date="${date}"[^>]*>[\\s\\S]*?<\\/\\1>`));
  assert.ok(match, `Calendar has a cell for ${date}`);
  return match[0];
}

function stateCounts(html) {
  return [...html.matchAll(/sleep-overview-state-count">×(\d+)<\/span>/g)].map(match => Number(match[1]));
}

state.ranges.sleep = 'day';
assert.doesNotMatch(renderSleep(), /sleep-calendar-days/);

for (const [range, label, count, clickableCount] of [['week', '周均睡眠评分', 7, 1], ['month', '月均睡眠评分', 30, 30]]) {
  state.ranges.sleep = range;
  const html = renderSleep();
  const overview = html.match(/<section[^>]+sleep-overview[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(overview, 'The period starts with one sleep overview card');
  assert.ok(html.indexOf(overview) < html.indexOf('睡眠结构'));
  assert.match(overview, new RegExp(`aria-label="${label}"`));
  assert.doesNotMatch(overview, /<h2[\s>]/);
  const scoredNights = [...overview.matchAll(/data-open-sleep-report="[^"]+"[^>]+aria-label="[^"]+，睡眠评分 \d+ 分，/g)].length;
  assert.ok(overview.includes(`已记录${scoredNights}晚睡眠`));
  assert.equal([...overview.matchAll(/data-open-sleep-report=/g)].length, clickableCount);
  assert.match(overview, /class="sleep-score-average"><small[^>]*>平均<\/small><strong/);
  assert.deepEqual([...overview.matchAll(/sleep-status-(good|fair|poor)\.png/g)].map(match => match[1]), ['good', 'fair', 'poor']);
  assert.doesNotMatch(overview, /sleep-overview-percent/);
  assert.equal([...overview.matchAll(/data-sleep-calendar-date=/g)].length, count);
  const record = cell(overview, '2026-11-30');
  assert.match(record, /^<button/);
  assert.match(record, /data-open-sleep-report="2026-11-30"/);
  assert.doesNotMatch(record, /class="sleep-calendar-date"/);
  assert.match(record, /2026年11月30日/);
  assert.match(record, /sleep-score.*sleep-calendar-duration">\d+h\d{2}m/s);
  if (range === 'week') {
    assert.deepEqual(stateCounts(overview), [1, 0, 0]);
    const future = cell(overview, '2026-12-01');
    assert.match(future, /sleep-calendar-future.*sleep-calendar-date">1</s);
    assert.match(future, /^<span/);
    assert.doesNotMatch(future, /data-open-sleep-report|sleep-score/);
  }
}

const sourceName = selectedSource('sleep');
const [loggedNight] = sleepDemoNights(sourceName);
const partial = { ...loggedNight, platformScore: null, algorithmScore: null, minutes: 452 };
const html = sleepTrend([partial], sourceName);
assert.doesNotMatch(html, /前一月|暂时无法对比/);
const clock = time => [time.getHours(), time.getMinutes()].map(part => String(part).padStart(2, '0')).join(':');
assert.ok(html.includes(`<strong>${clock(loggedNight.start)}</strong> 入睡`));
assert.ok(html.includes(`<strong>${clock(loggedNight.end)}</strong> 起床`));
assert.ok(sleepDayContent(loggedNight).includes(`<strong>${clock(loggedNight.end)}</strong> 起床`));
const previousNight = { ...loggedNight, day: new Date(2026, 9, 31), minutes: 422 };
assert.match(sleepTrend([partial, previousNight], sourceName), /比前一月多睡 <strong>30 分钟/);
const bedOnly = { ...loggedNight, minutes: null, start: null, end: null, stages: [] };
assert.match(sleepTrend([bedOnly], sourceName), /这段时间还没有睡眠记录。有记录后，我再帮您回顾变化。/);
const record = cell(html, activityDateKey(partial.day));
assert.match(record, /暂无评分/);
assert.match(record, /class="sleep-calendar-date">30</);
assert.doesNotMatch(record, /sleep-score/);
assert.match(record, /sleep-calendar-duration">7h32m/);
assert.match(html, /已记录0晚睡眠/);
assert.deepEqual(stateCounts(html), [0, 0, 0]);
const otherNights = sleepDemoNights(sourceName).slice(1, 4).map((night, index) => ({
  ...night, platformScore: null, algorithmScore: [86, 79, 74][index],
}));
const mixed = sleepTrend([partial, ...otherNights], sourceName);
assert.match(mixed, /已记录3晚睡眠/);
assert.deepEqual(stateCounts(mixed), [1, 1, 1]);
const missing = cell(html, '2026-11-29');
assert.match(missing, /class="sleep-calendar-date">29</);
assert.match(missing, /^<button[^>]+data-open-sleep-report="2026-11-29"/);
assert.doesNotMatch(missing, /sleep-score|0h00m/);
const withoutStages = { ...loggedNight, stages: [], platformScore: 99, algorithmScore: 96, assessment: null };
for (const [night, hasSleepDuration] of [
  [{ ...withoutStages, bed: null, rise: null }, true],
  [{ ...withoutStages, minutes: null }, false],
  [withoutStages, true],
]) {
  const noStagePeriod = sleepTrend([night], sourceName);
  const noStageCell = cell(noStagePeriod, activityDateKey(night.day));
  assert.match(noStageCell, /class="sleep-calendar-date">30</);
  assert.doesNotMatch(noStageCell, /sleep-score/);
  assert.match(noStageCell, hasSleepDuration ? /sleep-calendar-duration">7h32m/ : /sleep-calendar-duration">—/);
  assert.match(noStagePeriod, /已记录0晚睡眠/);
  assert.match(noStagePeriod, /sleep-score-average"><small[^>]*>平均<\/small><strong aria-label="暂无评分">—/);
  assert.deepEqual(stateCounts(noStagePeriod), [0, 0, 0]);
  assert.match(sleepDayContent(night), /<strong aria-label="暂无评分">--<\/strong>/);
}
console.log('Sleep overview, weekly and monthly dates, and independently missing scores passed.');
