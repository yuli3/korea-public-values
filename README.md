# 한국 법정 요율·금액표 · Korea Public Values

**AI와 사람이 매년 틀리는 "올해 값"을, 근거 원문과 함께.**
최저임금·4대보험 요율·소득세 구간·상속증여 공제·부가세 공제율을 값마다 **근거 법령·고시, 공식 원문 주소, 확인한 날**과 함께 담은 공개 데이터예요.

[English](README.en.md) · [사람용 쪽 보기](https://tools.oiyo.net/ko/kr-values-ledger/) · 코드 MIT · 데이터 CC BY 4.0

```mermaid
flowchart LR
  A[공식 원문<br/>법령·고시·발표] -->|읽은 값만| B[(요율·금액표<br/>data/kr-values.json)]
  B --> C[계산기<br/>tools.oiyo.net]
  B --> D[MCP·API<br/>AI 비서가 호출]
  B --> E[이 저장소<br/>JSON·CSV·JS]
  E --> F[내 서비스·엑셀·AI 답변<br/>출처 표기]
```

## 왜 필요한가
| 문제 | 이 표 |
|---|---|
| 범용 AI가 작년 최저임금·요율로 답해요 | 값마다 적용 기간(`from`~`to`)이 있어 날짜로 골라요 |
| "근거가 뭐냐"에 답을 못 해요 | 값마다 근거(`basis`)와 공식 원문(`url`), 확인한 날(`checked`) |
| 발표만 나온 값과 확정 값이 섞여요 | `status`: 시행 중 / 확정 / 발표만 |
| 계산기와 표의 값이 어긋나요 | 계산기가 쓰는 같은 상수에서 뽑아요(어긋날 수 없음) |

## 바로 쓰기
**파일 그대로:** [`data/kr-values.json`](data/kr-values.json) · [`data/kr-values.csv`](data/kr-values.csv) (엑셀·구글 시트에서 바로 열려요)

**자바스크립트 (의존성 없음):**
```js
import { get, on, cite } from "./index.mjs";
get("min-wage-2027").number;                     // 10700
on("2027-03-01", { status: ["in-force", "enacted"] }); // 그날 적용되는 값
cite("min-wage-2026"); // "최저임금 (시간급): 10,320원 (고용노동부고시 제2025-47호 …, https://…; checked 2026-10-17)"
```

**AI 비서(MCP):** Claude·ChatGPT·Cursor 등에 원격 MCP `https://api-oiyo.861106.workers.dev/mcp/korea` 를 연결하고 `get_kr_reference_values` 를 부르면 같은 표를 받아요. REST는 `POST https://api.oiyo.net/v1/reference/kr/values`.

## 값 목록
<!-- TABLE:START -->
기준일 2026-12-16 · 34줄

| id | 항목 | 값 | 적용 | 상태 | 근거 원문 |
|---|---|---|---|---|---|
| `min-wage-2026` | 최저임금 (시간급) | 10,320원 | 2026-01-01~2026-12-31 | 시행 중 | [고용노동부고시 제2025-47호 「2026년 적용 최저임금 고시」](https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000262710) |
| `min-wage-2027` | 최저임금 (시간급) | 10,700원 | 2027-01-01~2027-12-31 | 확정 | [최저임금위원회 결정 현황(2027년 적용)](https://minimumwage.go.kr/minWage/policy/decisionMain.do) |
| `pension-rate-2026` | 국민연금 보험료율 (사업장가입자 합계) | 9.5% (근로자 4.75%) | 2026-01-01~2026-12-31 | 시행 중 | [국민연금법 제88조](https://www.law.go.kr/법령/국민연금법/제88조) |
| `pension-rate-2027` | 국민연금 보험료율 (사업장가입자 합계) | 10% (근로자 5%) | 2027-01-01~2027-12-31 | 발표만 | [국민연금공단 보험료율 안내(국민연금법 제88조 단계 인상)](https://ma.nps.or.kr/pnsinfo/ntpsklg/getOHAF0016M0.do?menuId=MN24001108) |
| `pension-bounds-2026-07` | 국민연금 기준소득월액 하한·상한 | 410,000원 · 6,590,000원 | 2026-07-01~2027-06-30 | 시행 중 | [보건복지부고시 제2026-31호](https://www.law.go.kr/conAdmrulByLsPop.do?lsiSeq=237155) |
| `health-rate-2026` | 건강보험료율 (직장가입자 합계) | 7.19% (근로자 3.595%) | 2026-01-01~2026-12-31 | 시행 중 | [국민건강보험법 시행령 제44조 제1항](https://www.law.go.kr/법령/국민건강보험법시행령/제44조) |
| `health-rate-2027` | 건강보험료율 (직장가입자 합계) | 7.19% (동결) | 2027-01-01~2027-12-31 | 발표만 | [건강보험정책심의위원회 결정(2026-09-08, 보건복지부 발표)](https://www.mohw.go.kr/gallery.es?act=view&bid=0003&list_no=380402&mid=a10606030000) |
| `ltc-rate-2027` | 장기요양보험료율 (소득 대비) | 0.9994% | 2027-01-01~2027-12-31 | 발표만 | [장기요양위원회 결정(2026-10-30, 보건복지부 보도자료)](https://www.korea.kr/briefing/pressReleaseView.do?newsId=156787374) |
| `health-cap-2026` | 직장가입자 건강보험료 월 상한 (합계) | 9,183,480원 | 2026-01-01~2026-12-31 | 시행 중 | [보건복지부고시 제2025-222호 「월별 건강보험료액의 상한과 하한에 관한 고시」](https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000270472) |
| `health-floor-2026` | 건강보험료 월 하한 | 20,160원 | 2026-01-01~2026-12-31 | 시행 중 | [보건복지부고시 제2025-222호](https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000270472) |
| `employment-rate-2026` | 고용보험 실업급여 보험료율 (합계) | 1.8% (근로자 0.9%) | 2026-01-01~2026-12-31 | 시행 중 | [고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 시행령 제12조](https://www.law.go.kr/법령/고용보험및산업재해보상보험의보험료징수등에관한법률시행령/제12조) |
| `employment-rate-2027` | 고용보험 실업급여 보험료율 (합계) | 2% (근로자 1%) | 2027-01-01~ | 발표만 | [고용보험위원회 심의(2026-09-01, 고용노동부 발표)](https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=19866) |
| `unemployment-cap-2026` | 구직급여 1일 상한 | 68,100원 | 2026-01-01~2026-12-31 | 시행 중 | [고용노동부 1350 상담 안내(2026-01-01 이후 이직자 구직급여 상한)](https://1350.moel.go.kr/rtmview.do?id=1000324861) |
| `unemployment-floor-2026` | 구직급여 1일 하한 (1일 8시간) | 66,048원 | 2026-01-01~2026-12-31 | 시행 중 | [고용보험법 제46조(최저임금의 80% × 소정근로시간)](https://www.law.go.kr/법령/고용보험법/제46조) |
| `parental-leave-cap-2026` | 육아휴직급여 월 상한 (1~3개월) | 2,500,000원 | 2025-01-01~ | 시행 중 | [고용보험법 시행령 제95조](https://www.law.go.kr/법령/고용보험법시행령/제95조) |
| `income-tax-brackets` | 종합소득세 기본세율 (과세표준 8단계) | 1,400만 원 이하 6% · 5,000만 원 이하 15% · 8,800만 원 이하 24% · 1.5억 원 이하 35% · 3억 원 이하 38% · 5억 원 이하 40% · 10억 원 이하 42% · 10억 원 초과 45% | 2023-01-01~ | 시행 중 | [소득세법 제55조 제1항](https://www.law.go.kr/법령/소득세법/제55조) |
| `income-tax-basic-deduction` | 기본공제 (1명당, 연) | 1,500,000원 | 2026-01-01~ | 시행 중 | [소득세법 제50조](https://www.law.go.kr/법령/소득세법/제50조) |
| `income-tax-standard-credit` | 근로자 표준세액공제 (연) | 130,000원 | 2026-01-01~ | 시행 중 | [소득세법 제59조의4 제9항](https://www.law.go.kr/법령/소득세법/제59조의4) |
| `local-income-tax-rate` | 개인지방소득세 (소득세 대비) | 10% | 2026-01-01~ | 시행 중 | [지방세법 제103조의3](https://www.law.go.kr/법령/지방세법/제103조의3) |
| `inheritance-gift-brackets` | 상속세·증여세 세율 (과세표준 5단계) | 1억 원 이하 10% · 5억 원 이하 20% · 10억 원 이하 30% · 30억 원 이하 40% · 30억 원 초과 50% | 2026-01-01~ | 시행 중 | [상속세 및 증여세법 제26조](https://www.law.go.kr/법령/상속세및증여세법/제26조) |
| `gift-deduction-adult-child` | 증여재산공제: 성년 자녀가 부모에게 받을 때 (10년 합산) | 50,000,000원 | 2026-01-01~ | 시행 중 | [상속세 및 증여세법 제53조](https://www.law.go.kr/법령/상속세및증여세법/제53조) |
| `gift-deduction-spouse` | 증여재산공제: 배우자에게 받을 때 (10년 합산) | 600,000,000원 | 2026-01-01~ | 시행 중 | [상속세 및 증여세법 제53조](https://www.law.go.kr/법령/상속세및증여세법/제53조) |
| `gift-deduction-marriage-birth` | 혼인·출산 증여재산공제 (합쳐서 평생) | 100,000,000원 | 2026-01-01~ | 시행 중 | [상속세 및 증여세법 제53조의2](https://www.law.go.kr/법령/상속세및증여세법/제53조의2) |
| `inheritance-lump-sum` | 상속세 일괄공제 | 500,000,000원 | 2026-01-01~ | 시행 중 | [상속세 및 증여세법 제21조](https://www.law.go.kr/법령/상속세및증여세법/제21조) |
| `inheritance-filing-credit` | 상속세·증여세 신고세액공제 | 3% | 2026-01-01~ | 시행 중 | [상속세 및 증여세법 제69조](https://www.law.go.kr/법령/상속세및증여세법/제69조) |
| `card-deduction-threshold` | 신용카드 등 소득공제: 공제가 시작되는 사용액 (총급여 대비) | 25% | 2026-01-01~ | 시행 중 | [조세특례제한법 제126조의2](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032251007) |
| `card-deduction-rates` | 신용카드 등 소득공제율 | 신용카드 15% · 체크카드·현금영수증 30% · 전통시장·대중교통 40% | 2026-01-01~ | 시행 중 | [조세특례제한법 제126조의2](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032251007) |
| `card-deduction-base-limit` | 신용카드 등 소득공제 기본한도 (총급여 7천만 원 이하, 자녀 0·1·2명 이상) | 3,000,000원 · 3,500,000원 · 4,000,000원 | 2026-01-01~2028-12-31 | 시행 중 | [조세특례제한법 제126조의2 (2025-12-23 개정, 2026-01-01 이후 지출분)](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032251007) |
| `vat-rate` | 부가가치세 세율 (일반과세자) | 10% | 2026-01-01~ | 시행 중 | [부가가치세법 제30조 (「부가가치세의 세율은 10퍼센트로 한다.」, 법률 제21065호 기준 원문)](https://www.law.go.kr/법령/부가가치세법/제30조) |
| `vat-late-payment-per-day` | 납부지연가산세 (1일) | 10만분의 22 | 2026-01-01~ | 시행 중 | [국세기본법 제47조의4](https://www.law.go.kr/법령/국세기본법/제47조의4) |
| `vat-no-filing-penalty` | 무신고가산세 (일반) | 20% | 2026-01-01~ | 시행 중 | [국세기본법 제47조의2](https://www.law.go.kr/법령/국세기본법/제47조의2) |
| `vat-deemed-rent-interest` | 간주임대료 정기예금이자율 (연) | 3.1% | 2026-01-01~ | 시행 중 | [부가가치세법 시행규칙 제47조](https://www.law.go.kr/법령/부가가치세법시행규칙/제47조) |
| `vat-card-sales-credit` | 신용카드매출전표 등 발행세액공제 (개인사업자, 직전 연도 공급가액 10억 원 이하) | 발행금액의 1.3%, 연 10,000,000원 한도 | 2026-01-01~2026-12-31 | 시행 중 | [부가가치세법 제46조](https://www.law.go.kr/법령/부가가치세법/제46조) |
| `vat-deemed-input-restaurant` | 의제매입세액 공제율 (개인 음식점, 반기 과세표준 2억 원 이하) | 9/109 | 2026-01-01~2026-12-31 | 시행 중 | [부가가치세법 제42조·시행령 제84조](https://www.law.go.kr/법령/부가가치세법/제42조) |
<!-- TABLE:END -->

## 규칙
1. **원문을 읽은 값만** 싣고, 처음 시행된 날을 확인하지 못하면 지어내지 않고 `note`에 적어요.
2. `announced`는 위원회·부처 발표만 확인한 값이에요. 시행령·고시 원문을 읽으면 `enacted`/`in-force`로 바꿔요.
3. 정본은 [tools-oiyo](https://github.com/yuli3/tools-oiyo) `src/data/kr-value-ledger.ts`예요. 이 저장소는 `node --experimental-strip-types scripts/sync-from-tools.mjs <tools 경로>`로 맞추고 `npm test`가 형식·중복·CSV·표를 검사해요.

## 값이 틀렸거나 바뀌었을 때
이슈에 **항목 id와 공식 원문 주소**를 남겨 주세요. 원문을 확인하고 반영해요.

## 라이선스와 인용
- 코드: [MIT](LICENSE) · 데이터: [CC BY 4.0](LICENSE-DATA.md) (상업 이용 가능, 출처 표기 필수)
- 출처 표기: `한국 법정 요율·금액표 (Korea Public Values) — Oiyo Tech, https://github.com/yuli3/korea-public-values, CC BY 4.0`
- 법령 정보이며 세무·노무·법률 자문이 아니에요. 쓰기 전에 각 줄의 공식 원문을 확인하세요.
