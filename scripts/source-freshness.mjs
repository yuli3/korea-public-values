// Read-only audit: dates and HTTP responses cannot establish whether a legal value is current.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const DAY = 86400000;
export function dateMs(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const ms = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value ? ms : NaN;
}
export function officialUrl(value) {
  try {
    const u = new URL(value);
    // NPS and korea.kr are official sources in this ledger outside the go.kr namespace.
    return u.protocol === 'https:' && !u.username && !u.password && (!u.port || u.port === '443') &&
      (u.hostname.endsWith('.go.kr') || ['nps.or.kr', 'korea.kr'].some(h => u.hostname === h || u.hostname.endsWith(`.${h}`)));
  } catch { return false; }
}
export function audit(ledger, { asOf, staleDays = 60, horizonDays = 30 }) {
  const now = dateMs(asOf);
  if (!Number.isFinite(now)) throw new Error('기준일은 실제 날짜 YYYY-MM-DD여야 해요.');
  if (!Number.isInteger(staleDays) || staleDays < 1 || !Number.isInteger(horizonDays) || horizonDays < 0) throw new Error('날짜 간격이 잘못됐어요.');
  if (!Array.isArray(ledger.values) || !ledger.values.length) throw new Error('values가 비어 있어요.');
  return ledger.values.map(v => {
    const issues = [], review = [];
    const from = dateMs(v.from), checked = dateMs(v.checked), to = dateMs(v.to);
    if (!officialUrl(v.url)) issues.push('공식 HTTPS 출처 확인 필요');
    if (!Number.isFinite(from)) issues.push('시행일 누락·잘못된 날짜');
    if (!Number.isFinite(checked)) issues.push('확인일 누락·잘못된 날짜');
    if (checked > now) issues.push('확인일이 기준일보다 뒤');
    if (v.to !== undefined && (!Number.isFinite(to) || to < from)) issues.push('종료일 오류');
    if (now - checked >= staleDays * DAY) review.push(`확인 후 ${Math.floor((now - checked) / DAY)}일`);
    if (from > checked && from <= now) review.push('확인 뒤 시행일 도래: 시행 원문 재확인');
    if (to < now) review.push('적용 기간 끝남: 후속 항목 확인');
    else if (to >= now && to - now <= horizonDays * DAY) review.push(`${Math.floor((to - now) / DAY)}일 뒤 적용 기간 끝남`);
    if (from > now && from - now <= horizonDays * DAY) review.push(`${Math.floor((from - now) / DAY)}일 뒤 시행 예정`);
    if (v.status === 'announced') review.push('발표만 확인: 시행령·고시 재확인');
    if (v.status === 'enacted' && from <= now) review.push('시행일 도래: 상태 재확인');
    // The ledger explicitly warns that some from dates only identify the applicable year.
    if (/처음 시행된 날.*확인하지/.test(v.note ?? '')) review.push('실제 첫 시행일 미확인(기존 메모)');
    return { id: v.id, url: v.url, from: v.from, checked: v.checked, issues, review };
  });
}
export async function checkLinks(rows, { fetchFn = fetch, wait = sleep, intervalMs = 1000, timeoutMs = 8000 } = {}) {
  const results = new Map();
  for (const url of new Set(rows.map(r => r.url).filter(officialUrl))) {
    if (results.size) await wait(intervalMs);
    try {
      // Manual redirects avoid extra requests; no HEAD fallback or retries hit the source twice.
      const response = await fetchFn(url, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(timeoutMs), headers: { 'User-Agent': 'korea-public-values-source-audit/1.0' } });
      const code = response.status;
      const state = [404, 410].includes(code) ? '죽은 링크(HTTP)' : code >= 200 && code < 300 ? '응답 있음(내용 미확인)' : code >= 300 && code < 400 ? '이동 응답(목적지 미확인)' : '확인 못 함';
      results.set(url, { status: code, state });
      // A body cleanup failure must not replace an HTTP status that was already observed.
      await response.body?.cancel().catch(() => {});
    } catch (error) {
      results.set(url, { state: '확인 못 함', error: error.cause?.code ?? error.name ?? '통신 오류' });
    }
  }
  return results;
}
const cell = value => String(value ?? '없음').replaceAll('|', '\\|').replace(/[\r\n]/g, ' ');
export function renderReport(rows, links, options) {
  const count = fn => rows.filter(fn).length;
  const lines = ['# 공공 값 출처 점검', '', `기준일: ${options.asOf} · 항목 ${rows.length}개 · 서로 다른 공식 주소 ${new Set(rows.map(r => r.url).filter(officialUrl)).size}개`, '',
    `기준: 확인 후 ${options.staleDays}일 이상이면 재확인, 시행·종료일까지 ${options.horizonDays}일 이내이면 예정 항목 확인. 이 간격은 점검 기준이며 법적 유효 기간이 아니에요.`, '',
    `필수 정보 오류 ${count(r => r.issues.length)}개 · 재확인 후보 ${count(r => r.review.length)}개 · 실제 첫 시행일 미확인 ${count(r => r.review.some(x => x.startsWith('실제 첫 시행일')))}개.`, '',
    '확인일은 원문을 읽은 날이에요. 이번 HTTP 점검으로 원래 확인일을 갱신하지 않았어요. 값·요율·계산식은 바꾸지 않았어요.', '',
    '## 항목별 결과', '', '| id | 시행일(from) | 원문 확인일(checked) | 정보 오류 | 재확인 이유 |', '|---|---|---|---|---|'];
  for (const r of rows) lines.push(`| ${[r.id, r.from, r.checked, r.issues.join('; ') || '없음', r.review.join('; ') || '날짜 기준 경고 없음'].map(cell).join(' | ')} |`);
  lines.push('', '## 링크 결과', '', '주소당 GET 한 번, 요청 사이 1초 이상, 제한 시간 8초. 재시도와 이동 주소 따라가기는 하지 않아요. 404·410만 죽은 링크로 분류해요. 403·429·5xx·통신 실패는 확인 불가예요. 2xx도 오류 안내 화면일 수 있어 원문 내용은 별도로 읽어야 해요.', '', '| 공식 출처 URL | 해당 id | 결과 |', '|---|---|---|');
  for (const url of new Set(rows.map(r => r.url))) {
    const r = links.get(url);
    lines.push(`| ${cell(url)} | ${rows.filter(row => row.url === url).map(row => cell(row.id)).join(', ')} | ${cell(r ? `${r.state}${r.status ? ` HTTP ${r.status}` : ''}${r.error ? ` (${r.error})` : ''}` : '못 돌림')} |`);
  }
  lines.push('', `점검 시도 ${links.size}개 · HTTP 응답 ${[...links.values()].filter(r => r.status).length}개 · 못 돌림 ${new Set(rows.map(r => r.url)).size - links.size}개.`, '',
    `죽은 링크 ${[...links.values()].filter(r => r.state === '죽은 링크(HTTP)').length}개 · 확인 불가 ${[...links.values()].filter(r => r.state === '확인 못 함').length}개 · 이동 응답 ${[...links.values()].filter(r => r.status >= 300 && r.status < 400).length}개.`, '',
    '## 확인 한계', '', '새 개정의 존재·시행일과 원문 내용 대조는 못 돌림. 위 목록은 날짜·상태·기존 메모에 따른 검토 후보이며, 개정이 있었다는 판정이 아니에요. from은 기존 적용 시작일이고 실제 첫 시행일이 미확인인 항목은 따로 표시했어요.', '');
  return lines.join('\n');
}
async function main() {
  const args = process.argv.slice(2);
  const options = { asOf: new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' }), staleDays: 60, horizonDays: 30 };
  let live = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--links') live = true;
    else if (args[i] === '--as-of' && args[i + 1]) options.asOf = args[++i];
    else if (args[i] === '--help') { console.log('node scripts/source-freshness.mjs [--as-of YYYY-MM-DD] [--links]\n기본은 오프라인 점검, Markdown을 표준 출력으로 내보내요. --links는 공식 주소당 한 번만 요청해요.'); return; }
    else throw new Error(`알 수 없는 옵션: ${args[i]}`);
  }
  const ledger = JSON.parse(readFileSync(new URL('../data/kr-values.json', import.meta.url), 'utf8'));
  const rows = audit(ledger, options);
  const links = live ? await checkLinks(rows) : new Map();
  console.log(renderReport(rows, links, options));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(error => { console.error(error.message); process.exitCode = 1; });
