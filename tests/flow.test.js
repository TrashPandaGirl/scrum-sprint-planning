const test = require('node:test');
const assert = require('node:assert/strict');
const { loadCalc } = require('./load-calc');

const f = loadCalc({ currentSprintIdx: 0, sprints: [{}], members: [] });
const plain = v => JSON.parse(JSON.stringify(v)); // objects from the vm realm

test('CSV: commas, quotes, doubled quotes, line breaks inside fields, CRLF, BOM', () => {
  const r = f.parseCSV('\uFEFFIssue key,Summary,Created\r\nABC-1,"Login, mit ""SSO""\nzweite Zeile",21/Dec/26 3:15 PM\r\nABC-2,Plain,22/Dec/26 9:00 AM\r\n');
  assert.equal(r.delimiter, ',');
  assert.equal(r.rows.length, 3);
  assert.equal(r.rows[1][1], 'Login, mit "SSO"\nzweite Zeile');
  assert.equal(r.rows[2][2], '22/Dec/26 9:00 AM');
});

test('CSV: semicolon export (German Excel) is detected', () => {
  const r = f.parseCSV('Vorgangsschlüssel;Erstellt;Erledigt\nABC-1;01.12.2026 10:00;03.12.2026 16:00\n');
  assert.equal(r.delimiter, ';');
  assert.deepEqual(plain(r.rows[1]), ['ABC-1', '01.12.2026 10:00', '03.12.2026 16:00']);
});

test('dates: ISO, German, Jira English and German month names', () => {
  const cases = {
    '2026-12-21 15:15': '2026-12-21', '2026-12-21T15:15:00.000+0100': '2026-12-21',
    '21.12.2026 15:15': '2026-12-21', '21.12.26': '2026-12-21',
    '21/Dec/26 3:15 PM': '2026-12-21', '21/Dez/26 15:15': '2026-12-21', '3/Mär/26 9:00 AM': '2026-03-03',
    '3/Mrz/26': '2026-03-03', '1/Okt/26': '2026-10-01', '5/May/26': '2026-05-05', '5/Mai/26': '2026-05-05',
  };
  for (const [input, out] of Object.entries(cases)) assert.equal(f.parseFlexDate(input), out, input);
  for (const bad of ['', 'heute', '31.02.2026', '32/Dec/26', '21/Foo/26']) assert.equal(f.parseFlexDate(bad), null, bad);
});

test('numeric slash dates: the column decides day/month order', () => {
  assert.equal(f.detectSlashOrder(['21/12/2026', '03/04/2026']), 'dmy');
  assert.equal(f.detectSlashOrder(['12/21/2026', '03/04/2026']), 'mdy');
  assert.equal(f.detectSlashOrder(['03/04/2026']), 'dmy'); // ambiguous → Austrian order
  assert.equal(f.parseFlexDate('03/04/2026', 'mdy'), '2026-03-04');
  assert.equal(f.parseFlexDate('03/04/2026', 'dmy'), '2026-04-03');
});

test('columns: English and German Jira headers, planned start is ignored', () => {
  const en = plain(f.mapJiraColumns(['Summary', 'Issue key', 'Issue Type', 'Status', 'Created', 'Resolved', 'Custom field (Story Points)', 'Custom field (Start date)', 'Sprint', 'Sprint']));
  assert.deepEqual(en, { key: 1, type: 2, created: 4, start: 7, done: 5, sp: 6 });
  const de = plain(f.mapJiraColumns(['Zusammenfassung', 'Vorgangsschlüssel', 'Vorgangstyp', 'Erstellt', 'Erledigt', 'Lösung', 'Benutzerdefiniertes Feld (Target start)']));
  assert.deepEqual(de, { key: 1, type: 2, created: 3, start: -1, done: 4, sp: -1 });
  assert.equal(f.mapJiraColumns(['Status Category Changed', 'Resolution']).done, -1);
});

test('items: only finished tickets; open and invalid rows are counted, not kept', () => {
  const map = { key: 0, type: 1, created: 2, start: -1, done: 3, sp: 4 };
  const rows = [
    ['ABC-1', 'Story', '01.12.2026', '03.12.2026', '3'],
    ['ABC-2', 'Bug', '02.12.2026', '', ''],              // open
    ['ABC-3', 'Story', '05.12.2026', '04.12.2026', ''],  // done before created
    ['ABC-4', '', '', '06.12.2026', '2,5'],             // no created date
    ['', 'Story', '04.12.2026', '04.12.2026', ''],       // no key
  ];
  const r = f.buildFlowItems(rows, map);
  assert.equal(r.mode, 'lead');
  assert.equal(r.open, 1);
  assert.equal(r.invalid, 2);
  assert.deepEqual(plain(r.items), [
    { k: 'ABC-1', t: 'Story', c: '2026-12-01', s: null, d: '2026-12-03', sp: 3 },
    { k: 'Zeile 6', t: 'Story', c: '2026-12-04', s: null, d: '2026-12-04', sp: null },
  ]);
});

test('items come out sorted by done date, whatever the CSV order', () => {
  const map = { key: 0, type: -1, created: 1, start: -1, done: 2, sp: -1 };
  const r = f.buildFlowItems([['A-1', '01.12.2026', '20.12.2026'], ['A-2', '01.12.2026', '03.12.2026'], ['A-3', '01.12.2026', '10.12.2026']], map);
  assert.deepEqual(plain(r.items.map(i => i.k)), ['A-2', 'A-3', 'A-1']);
});

test('with a start column: cycle time mode, rows without start are invalid', () => {
  const map = { key: 0, type: -1, created: 1, start: 2, done: 3, sp: -1 };
  const r = f.buildFlowItems([['A-1', '01.12.2026', '07.12.2026', '09.12.2026'], ['A-2', '01.12.2026', '', '09.12.2026']], map);
  assert.equal(r.mode, 'cycle');
  assert.equal(r.items.length, 1);
  assert.equal(r.invalid, 1);
  assert.equal(f.flowDays(r.items[0], 'cycle'), 3); // 7.–9. inclusive
  assert.equal(f.flowDays(r.items[0], 'lead'), 9);  // 1.–9. inclusive
});

test('days count start and end day; same day = 1; crosses daylight saving', () => {
  assert.equal(f.flowDays({ c: '2026-12-04', d: '2026-12-04' }, 'lead'), 1);
  assert.equal(f.flowDays({ c: '2026-03-27', d: '2026-03-30' }, 'lead'), 4); // DST change on 29.03.
});

test('percentiles: nearest rank, "85 % took at most N days"', () => {
  const v = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  assert.equal(f.percentileNR(v, 0.5), 5);
  assert.equal(f.percentileNR(v, 0.85), 9);
  assert.equal(f.percentileNR(v, 0.95), 10);
  assert.equal(f.percentileNR([], 0.5), null);
  const s = plain(f.flowStats(v.map(n => ({ c: '2026-12-01', d: `2026-12-${String(n).padStart(2, '0')}` })), 'lead'));
  assert.deepEqual(s, { n: 10, p50: 5, p70: 7, p85: 9, p95: 10 });
});

test('throughput per week: Monday weeks, empty weeks included', () => {
  const items = [{ d: '2026-12-01' }, { d: '2026-12-06' }, { d: '2026-12-07' }, { d: '2026-12-22' }];
  assert.deepEqual(plain(f.throughputByWeek(items, '2026-12-01', '2026-12-22')), [
    { week: '2026-11-30', n: 2 }, { week: '2026-12-07', n: 1 }, { week: '2026-12-14', n: 0 }, { week: '2026-12-21', n: 1 },
  ]);
  assert.equal(f.isoWeek('2026-12-21'), 52);
  assert.equal(f.isoWeek('2027-01-01'), 53);
  assert.equal(f.isoWeek('2026-01-01'), 1);
});

test('merge: same key is replaced, result sorted by done date', () => {
  const m = plain(f.mergeFlowItems([{ k: 'A', d: '2026-12-05' }, { k: 'B', d: '2026-12-01' }], [{ k: 'A', d: '2026-12-09' }, { k: 'C', d: '2026-12-03' }]));
  assert.deepEqual(m.map(i => i.k + i.d.slice(8)), ['B01', 'C03', 'A09']);
});
