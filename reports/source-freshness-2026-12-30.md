결과: 일부 (스크립트·보고서 작성 완료, 외부 링크 상태 확인 불가)
PR 또는 worktree 경로: /Volumes/Samsung9100Pro1TB/coding/_worktrees/codex-korea-public-values-source-freshness
바꾼 것: 읽기 전용 점검 스크립트·시험·보고서만 추가. 값 변경 0.
돌린 검사와 결과: heavy-slot으로 새 시험 6개 통과, 오프라인 실행·diff 검사 통과. 공식 주소 30개 각 1회 요청은 모두 ENOTFOUND.
못 한 것·확인 못 한 것: HTTP 상태·원문 내용·새 개정 여부 확인 못 함. 전체 시험·빌드·lint 못 돌림. draft PR은 runner 몫.
다음 사람이 할 일: 네트워크가 되는 환경에서 원문 확인, 바깥 runner가 커밋·push·draft PR·큐 보고서와 상태 반영.

# 공공 값 출처 점검

기준일: 2026-12-30 · 항목 34개 · 서로 다른 공식 주소 30개

기준: 확인 후 60일 이상이면 재확인, 시행·종료일까지 30일 이내이면 예정 항목 확인. 이 간격은 점검 기준이며 법적 유효 기간이 아니에요.

필수 정보 오류 0개 · 재확인 후보 34개 · 실제 첫 시행일 미확인 15개.

확인일은 원문을 읽은 날이에요. 이번 HTTP 점검으로 원래 확인일을 갱신하지 않았어요. 값·요율·계산식은 바꾸지 않았어요.

## 항목별 결과

| id | 시행일(from) | 원문 확인일(checked) | 정보 오류 | 재확인 이유 |
|---|---|---|---|---|
| min-wage-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| min-wage-2027 | 2027-01-01 | 2026-11-01 | 없음 | 2일 뒤 시행 예정 |
| pension-rate-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| pension-rate-2027 | 2027-01-01 | 2026-11-02 | 없음 | 2일 뒤 시행 예정; 발표만 확인: 시행령·고시 재확인 |
| pension-bounds-2026-07 | 2026-07-01 | 2026-10-17 | 없음 | 확인 후 74일 |
| health-rate-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| health-rate-2027 | 2027-01-01 | 2026-11-02 | 없음 | 2일 뒤 시행 예정; 발표만 확인: 시행령·고시 재확인 |
| ltc-rate-2027 | 2027-01-01 | 2026-11-02 | 없음 | 2일 뒤 시행 예정; 발표만 확인: 시행령·고시 재확인 |
| health-cap-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| health-floor-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| employment-rate-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| employment-rate-2027 | 2027-01-01 | 2026-11-02 | 없음 | 2일 뒤 시행 예정; 발표만 확인: 시행령·고시 재확인 |
| unemployment-cap-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| unemployment-floor-2026 | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 1일 뒤 적용 기간 끝남 |
| parental-leave-cap-2026 | 2025-01-01 | 2026-10-17 | 없음 | 확인 후 74일 |
| income-tax-brackets | 2023-01-01 | 2026-10-17 | 없음 | 확인 후 74일 |
| income-tax-basic-deduction | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| income-tax-standard-credit | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| local-income-tax-rate | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| inheritance-gift-brackets | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| gift-deduction-adult-child | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| gift-deduction-spouse | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| gift-deduction-marriage-birth | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| inheritance-lump-sum | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| inheritance-filing-credit | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| card-deduction-threshold | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| card-deduction-rates | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일; 실제 첫 시행일 미확인(기존 메모) |
| card-deduction-base-limit | 2026-01-01 | 2026-10-17 | 없음 | 확인 후 74일 |
| vat-rate | 2026-01-01 | 2026-12-16 | 없음 | 실제 첫 시행일 미확인(기존 메모) |
| vat-late-payment-per-day | 2026-01-01 | 2026-10-12 | 없음 | 확인 후 79일; 실제 첫 시행일 미확인(기존 메모) |
| vat-no-filing-penalty | 2026-01-01 | 2026-10-12 | 없음 | 확인 후 79일; 실제 첫 시행일 미확인(기존 메모) |
| vat-deemed-rent-interest | 2026-01-01 | 2026-10-12 | 없음 | 확인 후 79일; 실제 첫 시행일 미확인(기존 메모) |
| vat-card-sales-credit | 2026-01-01 | 2026-11-20 | 없음 | 1일 뒤 적용 기간 끝남 |
| vat-deemed-input-restaurant | 2026-01-01 | 2026-11-20 | 없음 | 1일 뒤 적용 기간 끝남 |

## 링크 결과

주소당 GET 한 번, 요청 사이 1초 이상, 제한 시간 8초. 재시도와 이동 주소 따라가기는 하지 않아요. 404·410만 죽은 링크로 분류해요. 403·429·5xx·통신 실패는 확인 불가예요. 2xx도 오류 안내 화면일 수 있어 원문 내용은 별도로 읽어야 해요.

| 공식 출처 URL | 해당 id | 결과 |
|---|---|---|
| https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000262710 | min-wage-2026 | 확인 못 함 (ENOTFOUND) |
| https://minimumwage.go.kr/minWage/policy/decisionMain.do | min-wage-2027 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/국민연금법/제88조 | pension-rate-2026 | 확인 못 함 (ENOTFOUND) |
| https://ma.nps.or.kr/pnsinfo/ntpsklg/getOHAF0016M0.do?menuId=MN24001108 | pension-rate-2027 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/conAdmrulByLsPop.do?lsiSeq=237155 | pension-bounds-2026-07 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/국민건강보험법시행령/제44조 | health-rate-2026 | 확인 못 함 (ENOTFOUND) |
| https://www.mohw.go.kr/gallery.es?act=view&bid=0003&list_no=380402&mid=a10606030000 | health-rate-2027 | 확인 못 함 (ENOTFOUND) |
| https://www.korea.kr/briefing/pressReleaseView.do?newsId=156787374 | ltc-rate-2027 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000270472 | health-cap-2026, health-floor-2026 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/고용보험및산업재해보상보험의보험료징수등에관한법률시행령/제12조 | employment-rate-2026 | 확인 못 함 (ENOTFOUND) |
| https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=19866 | employment-rate-2027 | 확인 못 함 (ENOTFOUND) |
| https://1350.moel.go.kr/rtmview.do?id=1000324861 | unemployment-cap-2026 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/고용보험법/제46조 | unemployment-floor-2026 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/고용보험법시행령/제95조 | parental-leave-cap-2026 | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/소득세법/제55조 | income-tax-brackets | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/소득세법/제50조 | income-tax-basic-deduction | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/소득세법/제59조의4 | income-tax-standard-credit | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/지방세법/제103조의3 | local-income-tax-rate | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/상속세및증여세법/제26조 | inheritance-gift-brackets | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/상속세및증여세법/제53조 | gift-deduction-adult-child, gift-deduction-spouse | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/상속세및증여세법/제53조의2 | gift-deduction-marriage-birth | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/상속세및증여세법/제21조 | inheritance-lump-sum | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/상속세및증여세법/제69조 | inheritance-filing-credit | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032251007 | card-deduction-threshold, card-deduction-rates, card-deduction-base-limit | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/부가가치세법/제30조 | vat-rate | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/국세기본법/제47조의4 | vat-late-payment-per-day | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/국세기본법/제47조의2 | vat-no-filing-penalty | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/부가가치세법시행규칙/제47조 | vat-deemed-rent-interest | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/부가가치세법/제46조 | vat-card-sales-credit | 확인 못 함 (ENOTFOUND) |
| https://www.law.go.kr/법령/부가가치세법/제42조 | vat-deemed-input-restaurant | 확인 못 함 (ENOTFOUND) |

점검 시도 30개 · HTTP 응답 0개 · 못 돌림 0개.

죽은 링크로 판정된 주소는 없지만, 전부 DNS 조회 실패(ENOTFOUND)여서 정상 여부는 확인하지 못했어요.

죽은 링크 0개 · 확인 불가 30개 · 이동 응답 0개.

## 확인 한계

새 개정의 존재·시행일과 원문 내용 대조는 못 돌림. 위 목록은 날짜·상태·기존 메모에 따른 검토 후보이며, 개정이 있었다는 판정이 아니에요. from은 기존 적용 시작일이고 실제 첫 시행일이 미확인인 항목은 따로 표시했어요.


## 실행과 검증 기록

새 시험 6개가 모두 통과했어요. 날짜 경계·공식 주소 판별·주소 중복 제거·요청 간격·HTTP 상태·시간 초과·응답 정리 실패·원본 불변을 확인했어요.

- 오프라인 점검: `node scripts/source-freshness.mjs --as-of 2026-12-30`
- 링크 포함 점검: `node scripts/source-freshness.mjs --as-of 2026-12-30 --links > reports/source-freshness-2026-12-30.md`
- 시험: `/Volumes/Samsung9100Pro1TB/coding/_codex-queue/heavy-slot.sh node --test scripts/source-freshness.test.mjs`
- 옵션을 생략하면 한국 날짜의 오늘을 기준으로 해요. 네트워크 요청은 `--links`를 넣을 때만 해요. 표준 출력으로만 보고서를 내보내며 데이터 파일에는 쓰지 않아요.
- 실제 링크 점검은 주소 30개마다 1회 시도했고, 모두 `ENOTFOUND`로 끝났어요. 이 환경에서는 죽은 링크 목록을 확정할 수 없어요. 다른 수단으로 재요청하지 않았어요.
- 34개 모두 필수 칸은 있고 날짜·공식 도메인 형식 검사를 통과했어요. 26개는 확인 후 60일 이상, 10개는 30일 안에 적용 기간 종료, 5개는 30일 안에 시행 예정, 4개는 발표만 확인한 상태예요. 서로 겹치는 수이며, 재확인 후보는 총 34개예요.
- 공식 주소의 도메인 검사는 `*.go.kr`, 국민연금공단 `nps.or.kr`와 그 하위 주소, 정부 정책브리핑 `korea.kr`와 그 하위 주소를 허용해요. 도메인이 맞다는 것만으로 근거 내용까지 확인됐다고 보지는 않아요.
- 기존 `scripts/check.mjs`는 형식·CSV 일치를 검사하지만, 날짜 경과·시행일 미확인 메모·실제 HTTP 응답을 점검하지 않아 별도 읽기 전용 스크립트를 추가했어요.
- 저장소에는 `AGENTS.md`·`CLAUDE.md`가 없었어요. 작업공간의 공통 규칙과 company-brain `origin/main:AGENTS.md`, `origin/main:control-tower/settled-questions.md`를 읽었어요.
- 중복 검사: company-brain `origin/main:scripts/dup-check.py`를 `/tmp/dup-check.py`로 꺼내 실행했어요. 원본 위치를 기준으로 registry도 읽도록 실행한 결과 539개 중 최고 점수 0.02로, 의심 기준 0.25 미만이었어요. tools-oiyo·blog-oiyo·wiki-oiyo·news-oiyo/social/direct-queue.json은 옆 경로에 없어 못 읽었어요. 이 검사는 코드 중복 검색을 대신하지 않아요.
- 전체 시험·빌드·lint는 못 돌림(이번 요청은 바뀐 부분 시험만). UI 변경 없음. 브라우저 실행 없음. 화면 검사: Claude 몫(이번 일감은 화면·주소·크기 대상 없음).
- `git diff --exit-code -- data schema index.mjs index.d.ts package.json` 통과: 값·CSV·스키마·내보내기·패키지 변경 0. `git diff --check` 통과.
- 원본 확인용 SHA-256: JSON `7fb1c59d0de8de40856378d04ef883505400d583cb7d0eff6a4bfd0c98cf53cc`, CSV `34520332860345e13e963f2ac0d63296291402f0eaf9212b91fc174e0eacc825`.
- 커밋·push·draft PR·queue.md 변경은 하지 않았어요. 바깥 runner가 맡아요.

## 다음 사람이 확인할 것

네트워크가 되는 환경에서 주소 30개의 HTTP 상태와 원문 내용을 확인해 주세요. 특히 2027년 시행 예정 5개(그중 발표만 확인한 4개), 2026년 말 종료 10개, 실제 첫 시행일 미확인 15개를 먼저 살펴봐 주세요. 이번 결과를 근거로 값이나 원문 확인일을 자동으로 바꾸면 안 돼요. 값 수정은 별도 승인이 필요해요.
