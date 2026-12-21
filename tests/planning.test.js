const test = require('node:test');
const assert = require('node:assert/strict');
const { loadCalc } = require('./load-calc');

// Sprint 2025-03-03 (Mo) … 2025-03-16 (So): 10 workdays, no holidays.
const dev = (id, o = {}) => ({ id, name: 'Dev', role: 'Developer', focus: 70, workDays: [1, 2, 3, 4, 5], weeklyHours: 40, meetingHours: 0, ...o });
const sprint = (nr, start, end, dayStates = {}) => ({ nr, start, end, unit: 'days', meetingHours: 0, dayStates });
const plain = v => JSON.parse(JSON.stringify(v));

test('focus factor: module on uses focus %, module off plans with 100 %', () => {
  const on = loadCalc({ currentSprintIdx: 0, members: [dev(1)], sprints: [sprint(1, '2025-03-03', '2025-03-16')], modules: {} });
  assert.equal(on.focusFactor(dev(1)), 0.7);
  assert.equal(on.memberSprintCapacity(dev(1)), 7); // 10 days × 70 %
  const off = loadCalc({ currentSprintIdx: 0, members: [dev(1)], sprints: [sprint(1, '2025-03-03', '2025-03-16')], modules: { focus: false } });
  assert.equal(off.focusFactor(dev(1)), 1);
  assert.equal(off.memberSprintCapacity(dev(1)), 10);
  assert.equal(off.memberTheoreticalMax(dev(1)), 10);
});

test('focus does not change the capacity ratio of the recommendation', () => {
  const st = modules => loadCalc({ currentSprintIdx: 0, members: [dev(1), dev(2)], modules,
    sprints: [sprint(1, '2025-03-03', '2025-03-16', { '2025-03-03:1': 'absent' })] }).commitmentRecommendation(30);
  assert.deepEqual(plain(st({})), plain(st({ focus: false })));
});

test('recommendation for any sprint, not only the current one', () => {
  const c = loadCalc({ currentSprintIdx: 0, members: [dev(1), dev(2)],
    sprints: [sprint(1, '2025-03-03', '2025-03-16'), sprint(2, '2025-03-17', '2025-03-30', { '2025-03-17:1': 'absent', '2025-03-18:1': 'half' })] });
  assert.equal(c.commitmentRecommendation(30).ratio, 1);
  const r = c.commitmentRecommendation(30, c.upcomingSprints(2)[1].sprint);
  assert.equal(r.ratio, 18.5 / 20);
  assert.equal(r.absenceDays, 1.5);
  // Holidays of a planned sprint count too: 2025-12-22 … 2026-01-04 has 25./26.12. and 01.01.
  const xmas = c.commitmentRecommendation(30, sprint(9, '2025-12-22', '2026-01-04'));
  assert.equal(xmas.holidays, 3);
  assert.equal(xmas.ratio, 7 / 10);
});

test('upcoming sprints: current, then created ones, then planned ones like „+ Nächster Sprint“', () => {
  const c = loadCalc({ currentSprintIdx: 1, members: [],
    sprints: [sprint(1, '2026-11-30', '2026-12-13'), sprint(2, '2026-12-14', '2026-12-27'), sprint(3, '2026-12-27', '2027-01-09', { x: 'absent' })] });
  const u = c.upcomingSprints(4);
  assert.deepEqual(plain(u.map(x => [x.sprint.nr, x.sprint.start, x.sprint.end, x.idx])), [
    [2, '2026-12-14', '2026-12-27', 1],
    [3, '2026-12-27', '2027-01-09', 2],
    [4, '2027-01-09', '2027-01-22', null],
    [5, '2027-01-22', '2027-02-04', null],
  ]);
  assert.deepEqual(plain(u[2].sprint.dayStates), {});
  assert.equal(c.upcomingSprints(1).length, 1);
  const noDates = loadCalc({ currentSprintIdx: 0, members: [], sprints: [sprint(1, '', '')] });
  assert.equal(noDates.upcomingSprints(3).length, 1);
});

test('samples: last n usable sprints, scaled to full capacity, low-capacity sprints left out', () => {
  const { forecastSamples, MIN_CAP_RATIO } = loadCalc({ currentSprintIdx: 0, members: [], sprints: [sprint(1, '', '')] });
  assert.equal(MIN_CAP_RATIO, 0.4);
  const v = [
    { sp: 30 },                    // no ratio stored: counts as is
    { sp: 0, capRatio: 1 },        // no SP: ignored
    { sp: 20, capRatio: 0.5 },     // half the team away → 40 at full capacity
    { sp: 8, capRatio: 0.2 },      // Christmas sprint: too little capacity to scale up
    { sp: 30, capRatio: 1 },
    { sp: 27, capRatio: 0.9 },     // → 30
  ];
  assert.deepEqual(plain(forecastSamples(v, 6, true)), { values: [30, 40, 30, 30], scaled: 2, skipped: 1 });
  assert.deepEqual(plain(forecastSamples(v, 2, true)), { values: [30, 30], scaled: 1, skipped: 0 });
  assert.deepEqual(plain(forecastSamples(v, 3, true)), { values: [40, 30, 30], scaled: 2, skipped: 1 });
  assert.deepEqual(plain(forecastSamples(v, 0, false)), { values: [30, 20, 8, 30, 27], scaled: 0, skipped: 0 });
  assert.deepEqual(plain(forecastSamples([{ sp: 10, capRatio: '' }, { sp: 12, capRatio: null }], 6, true)).values, [10, 12]);
});

test('backlog forecast takes a capacity ratio per sprint, full capacity after the list', () => {
  const { backlogForecast } = loadCalc({ currentSprintIdx: 0, members: [], sprints: [sprint(1, '', '')] });
  // 20 per sprint at ratios 1, 0.5, 0 (all away), then 1: 20 + 10 + 0 + 20 + 20 = 70 → 70 SP in 5 sprints
  const f = backlogForecast([20, 20, 20], 70, [1, 0.5, 0]);
  assert.equal(f.p50, 5);
  assert.equal(f.p95, 5);
  // A plain number still means: only the current sprint is reduced
  assert.equal(backlogForecast([20, 20, 20], 90, 0.5).p50, backlogForecast([20, 20, 20], 90, [0.5]).p50);
});

test('runs parameter: more runs, same seed per setting, stable numbers', () => {
  const { velocityForecast, backlogForecast } = loadCalc({ currentSprintIdx: 0, members: [], sprints: [sprint(1, '', '')] });
  const h = [18, 25, 31, 22, 27, 35];
  const a = velocityForecast(h, 0.9, 24, 50000);
  assert.equal(a.runs, 50000);
  assert.equal(a.outcomes.length, 50000);
  assert.deepEqual(plain([a.p50, a.p85, a.pPlanned]), plain((({ p50, p85, pPlanned }) => [p50, p85, pPlanned])(velocityForecast(h, 0.9, 24, 50000))));
  assert.equal(backlogForecast(h, 200, [1, 0.8], 100000).runs, 100000);
});

test('next sprint: „+ Nächster Sprint“ finds a sprint created ahead instead of adding a duplicate', () => {
  const sprints = [sprint(13, '2025-03-03', '2025-03-16'), sprint(14, '2025-03-17', '2025-03-30'), sprint(15, '2025-03-31', '2025-04-13')];
  const at = idx => loadCalc({ currentSprintIdx: idx, members: [], sprints }).nextSprintIndex();
  assert.equal(at(0), 1);   // from 13: 14 exists
  assert.equal(at(1), 2);   // from 14: 15 exists (e.g. created via „Anlegen“)
  assert.equal(at(2), -1);  // from 15: no 16 yet, so a new one gets created
  // Numbers loaded from older files may be strings
  const str = loadCalc({ currentSprintIdx: 0, members: [], sprints: [{ ...sprints[0], nr: '13' }, { ...sprints[1], nr: '14' }] });
  assert.equal(str.nextSprintIndex(), 1);
});
