import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { audit, checkLinks, dateMs, officialUrl, renderReport } from './source-freshness.mjs';

const options = { asOf: '2026-12-30', staleDays: 60, horizonDays: 30 };
const base = { id: 'sample', url: 'https://www.law.go.kr/example', from: '2026-01-01', checked: '2026-12-01', status: 'in-force' };
const inspect = patch => audit({ values: [{ ...base, ...patch }] }, options)[0];

test('calendar dates, missing fields, future checks and period errors are reported', () => {
  assert.ok(Number.isNaN(dateMs('2026-02-30')));
  assert.ok(Number.isFinite(dateMs('2024-02-29')));
  assert.equal(inspect({ from: '', checked: undefined, url: undefined }).issues.length, 3);
  assert.ok(inspect({ checked: '2026-12-31' }).issues.includes('확인일이 기준일보다 뒤'));
  assert.ok(inspect({ to: '2025-12-31' }).issues.includes('종료일 오류'));
  assert.ok(inspect({ from: '2026-02-30' }).issues.includes('시행일 누락·잘못된 날짜'));
  assert.throws(() => audit({ values: [base] }, { ...options, asOf: '2026-02-30' }));
});

test('official source hostname checks reject lookalikes, credentials and HTTP', () => {
  for (const url of ['https://ma.nps.or.kr/a', 'https://www.korea.kr/a', base.url]) assert.ok(officialUrl(url));
  for (const url of ['https://law.go.kr.evil.test/a', 'https://evil-nps.or.kr/a', 'http://www.law.go.kr/a', 'https://user:pass@www.law.go.kr/a', 'https://www.law.go.kr:444/a', 'bad']) assert.equal(officialUrl(url), false);
});

test('age boundary, effective dates, announcements, expiry and uncertain first dates', () => {
  assert.ok(inspect({ checked: '2026-10-31' }).review.includes('확인 후 60일'));
  assert.deepEqual(inspect({ checked: '2026-11-01' }).review, []);
  assert.ok(inspect({ from: '2026-12-15' }).review.some(s => s.startsWith('확인 뒤 시행일')));
  assert.ok(inspect({ from: '2027-01-01', status: 'announced' }).review.includes('2일 뒤 시행 예정'));
  assert.ok(inspect({ status: 'announced' }).review.some(s => s.startsWith('발표만 확인')));
  assert.ok(inspect({ status: 'enacted' }).review.some(s => s.startsWith('시행일 도래')));
  assert.ok(inspect({ to: '2026-12-29' }).review.some(s => s.startsWith('적용 기간 끝남')));
  assert.ok(inspect({ to: '2026-12-30' }).review.includes('0일 뒤 적용 기간 끝남'));
  assert.ok(inspect({ note: '처음 시행된 날은 확인하지 않아 적지 않았어요.' }).review.some(s => s.startsWith('실제 첫 시행일 미확인')));
});

test('one sequential GET per unique official URL, no redirects or retries, paced requests', async () => {
  const statuses = [200, 404, 410, 403, 429, 503, 302, 'error'];
  const rows = statuses.map((status, i) => ({ id: `row-${i}`, url: `https://www.law.go.kr/${i}` }));
  const calls = [], waits = [];
  let active = false;
  const results = await checkLinks([...rows, rows[0], { url: 'https://example.com' }], {
    wait: async ms => { assert.equal(active, false); waits.push(ms); },
    fetchFn: async (url, init) => {
      assert.equal(active, false); active = true;
      assert.equal(init.method, 'GET'); assert.equal(init.redirect, 'manual'); assert.ok(init.signal);
      calls.push(url);
      const status = statuses[rows.findIndex(r => r.url === url)];
      active = false;
      if (status === 'error') throw Object.assign(new Error('private diagnostic'), { cause: { code: 'ENOTFOUND' } });
      return { status, body: { cancel: async () => {} } };
    }
  });
  assert.equal(calls.length, 8);
  assert.deepEqual(waits, Array(7).fill(1000));
  assert.equal(results.get(rows[0].url).state, '응답 있음(내용 미확인)');
  for (const i of [1, 2]) assert.equal(results.get(rows[i].url).state, '죽은 링크(HTTP)');
  for (const i of [3, 4, 5, 7]) assert.equal(results.get(rows[i].url).state, '확인 못 함');
  assert.equal(results.get(rows[6].url).state, '이동 응답(목적지 미확인)');
  assert.equal(results.get(rows[7].url).error, 'ENOTFOUND');
  assert.ok(!JSON.stringify([...results]).includes('private diagnostic'));
});

test('actual ledger stays unchanged; report includes every id, warnings and untested links', () => {
  const ledger = JSON.parse(readFileSync(new URL('../data/kr-values.json', import.meta.url), 'utf8'));
  const before = JSON.stringify(ledger);
  const rows = audit(ledger, options);
  const report = renderReport(rows, new Map(), options);
  assert.equal(JSON.stringify(ledger), before);
  assert.equal(rows.length, ledger.values.length);
  for (const row of rows) assert.ok(report.includes(`| ${row.id} |`));
  assert.equal(rows.filter(r => r.issues.length).length, 0);
  assert.equal(rows.filter(r => r.review.some(s => s.startsWith('실제 첫 시행일'))).length, 15);
  assert.ok(report.includes('못 돌림'));
});

test('timeouts stay unknown and body cleanup does not hide an observed HTTP response', async () => {
  const timeout = await checkLinks([base], {
    fetchFn: async () => { throw new DOMException('timeout', 'TimeoutError'); }
  });
  assert.deepEqual(timeout.get(base.url), { state: '확인 못 함', error: 'TimeoutError' });
  const cleanup = await checkLinks([base], {
    fetchFn: async () => ({ status: 410, body: { cancel: async () => { throw new Error('cancel failed'); } } })
  });
  assert.deepEqual(cleanup.get(base.url), { status: 410, state: '죽은 링크(HTTP)' });
});
