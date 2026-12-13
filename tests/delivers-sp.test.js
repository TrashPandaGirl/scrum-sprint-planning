const test = require('node:test');
const assert = require('node:assert/strict');
const { loadCalc } = require('./load-calc');

// Sprint 2025-03-03 (Mo) … 2025-03-16 (So): 10 workdays, no holidays.
const member = (id, role, o = {}) => ({ id, name: role, role, focus: 100, workDays: [1, 2, 3, 4, 5], weeklyHours: 40, meetingHours: 0, ...o });
const away = id => Object.fromEntries([3, 4, 5, 6, 7, 10, 11, 12, 13, 14].map(d => [`2025-03-${String(d).padStart(2, '0')}:${id}`, 'absent']));
const setup = (members, dayStates = {}) =>
  loadCalc({ currentSprintIdx: 0, members, sprints: [{ start: '2025-03-03', end: '2025-03-16', unit: 'days', meetingHours: 0, dayStates }] });
const team = () => [member(1, 'Developer'), member(2, 'Developer'), member(3, 'QA'), member(4, 'Product Owner'), member(5, 'Scrum Master')];

test('default follows the role: Scrum Master and Product Owner off, everyone else on', () => {
  const { deliversSP } = setup([]);
  for (const r of ['Scrum Master', 'Product Owner', 'scrum master', 'Scrum-Master', 'Scrum Masterin', 'Product Owner:in', 'PO', 'SM']) assert.equal(deliversSP({ role: r }), false, r);
  for (const r of ['Developer', 'QA', 'Designer', 'DevOps', 'Scrum Master / Developer', 'Support', '', undefined]) assert.equal(deliversSP({ role: r }), true, String(r));
});

test('an explicit choice wins over the role', () => {
  const { deliversSP } = setup([]);
  assert.equal(deliversSP({ role: 'Scrum Master', deliversSP: true }), true);
  assert.equal(deliversSP({ role: 'Developer', deliversSP: false }), false);
});

test('an absent Product Owner or Scrum Master changes neither recommendation nor capacity', () => {
  const full = setup(team());
  for (const id of [4, 5]) {
    const c = setup(team(), away(id));
    assert.deepEqual({ ...c.commitmentRecommendation(30) }, { ...full.commitmentRecommendation(30) });
    assert.equal(c.teamTotalCapacity(), full.teamTotalCapacity());
  }
  assert.equal(full.commitmentRecommendation(30).high, 30);
  assert.equal(full.teamTotalCapacity(), 30); // 3 people × 10 days
});

test('an absent developer counts as a third of three delivering people', () => {
  const r = setup(team(), away(1)).commitmentRecommendation(30);
  assert.ok(Math.abs(r.ratio - 2 / 3) < 1e-9);
  assert.equal(r.high, 20);
  assert.equal(r.low, 18);
  assert.equal(r.absenceDays, 10);
});

test('a Scrum Master who also delivers counts again', () => {
  const members = team();
  members[4].deliversSP = true;
  assert.ok(Math.abs(setup(members, away(5)).commitmentRecommendation(30).ratio - 3 / 4) < 1e-9);
});

test('nobody delivers: ratio and capacity are 0', () => {
  const c = setup([member(1, 'Product Owner')]);
  assert.equal(c.commitmentRecommendation(30).ratio, 0);
  assert.equal(c.teamTotalCapacity(), 0);
});
