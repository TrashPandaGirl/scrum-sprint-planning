// The planner must work without network access: guards the CSP, the embedded libraries and external references.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const html = fs.readFileSync(path.join(__dirname, '..', 'scrum-sprint-planner.html'), 'utf8');

// SHA-512 of the published files (identical on npm and cdnjs)
const LIBS = {
  'lib-html2canvas': 'BNaRQnYJYiPSqHHDb58B0yaPfCu+Wgds8Gp/gU33kqBtgNS4tSPHuGibyoeqMV/TJlSKda6FXzoEyYGjTe+vXA==',
  'lib-jspdf': 'qZvrmS2ekKPF2mSznTQsxqPgnpkI4DNTlrdUmTzrDgektczlKNRRhy5X5AAOnx5S09ydFYWWNSfcEqDTTHgtNA==',
};
const libPattern = id => new RegExp(`<script id="${id}">([\\s\\S]*?)</script>`);

test('embedded libraries are the unmodified published files', () => {
  for (const [id, expected] of Object.entries(LIBS)) {
    const code = html.match(libPattern(id))?.[1];
    assert.ok(code, `${id} is missing`);
    assert.equal(crypto.createHash('sha512').update(code).digest('base64'), expected, id);
  }
});

test('CSP blocks the network and comes before any script or style', () => {
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  assert.ok(csp, 'CSP is missing');
  assert.ok(csp.index < html.search(/<(script|style|link)\b/));
  const rules = Object.fromEntries(csp[1].split(';').map(r => r.trim().split(/ (.*)/s)));
  assert.equal(rules['default-src'], "'none'");
  assert.equal(rules['connect-src'], "'none'");
  assert.equal(rules['form-action'], "'none'");
  assert.doesNotMatch(csp[1], /https?:|\*|'self'|unsafe-eval/);
});

test('app code references no external files and makes no requests', () => {
  const app = Object.keys(LIBS).reduce((s, id) => s.replace(libPattern(id), ''), html);
  assert.doesNotMatch(app, /\b(src|href|action)\s*=\s*["']?\s*(https?:)?\/\//i);
  assert.doesNotMatch(app, /url\(\s*["']?\s*(https?:)?\/\/|@import/i);
  assert.doesNotMatch(app, /\bfetch\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon/);
});
