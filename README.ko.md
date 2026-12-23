# 세계 공공 값 장부 · World Public Values

**올해 최저임금을, 그 값이 나온 공식 원문과 함께.**
11개 나라·지역의 최저임금을 값마다 **공식 원문 주소, 적용 기간, 상태, 확인한 날**과 함께 담은 공개 데이터예요. 코드 MIT, 데이터 CC BY 4.0.

[English](README.md) · 한국 값 자세히: [korea-public-values](https://github.com/yuli3/korea-public-values)

```mermaid
flowchart LR
  A[공식 원문<br/>법령·고시·발표] -->|읽은 값만| B[(data/world-values.json)]
  B --> C[JSON · CSV · JS]
  B --> D[OIYO 계산기<br/>tools.oiyo.net]
  B --> E[MCP·API<br/>AI 비서]
  C --> F[내 급여 프로그램·엑셀·AI 답변<br/>출처 표기]
```

## 왜 필요한가
| 문제 | 이 장부 |
|---|---|
| AI가 작년 최저임금으로 답해요 | 값마다 `from`~`to`가 있어 날짜로 골라요 |
| "그 숫자 근거가 뭐예요?" | 줄마다 `basis` + 공식 `url` + 확인한 날 `checked` |
| 발표만 된 값과 확정 값이 섞여요 | `status`: 시행 중 / 확정 / 발표만 |
| 그 나라 말을 못 읽어요 | 영어 `label`과 현지어 `labelLocal`을 나란히 |

## 바로 쓰기
**파일:** [`data/world-values.json`](data/world-values.json) · [`data/world-values.csv`](data/world-values.csv)

```js
import { get, on, cite } from "./index.mjs";
get("de-min-wage-2027").number;                         // 14.6
on("2027-01-15", { country: "DE", group: "min-wage" }); // 그날 적용되는 값
```

## 값 목록
<!-- TABLE:START -->
As of 2026-12-23 · 29 values · 11 countries/territories

| | id | item | value | applies | status | official source |
|---|---|---|---|---|---|---|
| KR | `kr-min-wage-2026` | Minimum wage | 10,320 KRW/hour | 2026-01-01~2026-12-31 | in force | [고용노동부고시 제2025-47호](https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000262710) |
| KR | `kr-min-wage-2027` | Minimum wage | 10,700 KRW/hour | 2027-01-01~2027-12-31 | enacted | [최저임금위원회 결정 현황(2027년 적용)](https://minimumwage.go.kr/minWage/policy/decisionMain.do) |
| JP | `jp-min-wage-tokyo-2026` | Regional minimum wage (Tokyo) | 1,280 JPY/hour | 2026-10-01~ | in force | [東京労働局 「東京都の最低賃金は令和8年10月1日から、1,280円になります」](https://jsite.mhlw.go.jp/tokyo-hellowork/list/kiba/minimum-wage-information_2026.html) |
| US | `us-min-wage-federal` | Federal minimum wage (FLSA) | 7.25 USD/hour | 2026-07-01~ | in force | [Fair Labor Standards Act; DOL consolidated state minimum wage table (rev. 2026-07-01)](https://www.dol.gov/agencies/whd/mw-consolidated) |
| US | `us-min-wage-ca-2026` | California minimum wage | 16.9 USD/hour | 2026-07-01~ | in force | [DOL consolidated state minimum wage table (rev. 2026-07-01)](https://www.dol.gov/agencies/whd/mw-consolidated) |
| US | `us-min-wage-ny-nyc-2026` | New York minimum wage (NYC area) | 17 USD/hour | 2026-07-01~ | in force | [DOL consolidated state minimum wage table (rev. 2026-07-01)](https://www.dol.gov/agencies/whd/mw-consolidated) |
| US | `us-min-wage-ny-rest-2026` | New York minimum wage (rest of state) | 16 USD/hour | 2026-07-01~ | in force | [DOL consolidated state minimum wage table (rev. 2026-07-01)](https://www.dol.gov/agencies/whd/mw-consolidated) |
| GB | `gb-min-wage-21-plus-2026` | National Living Wage (21 and over) | 12.71 GBP/hour | 2026-04-01~2027-03-31 | in force | [gov.uk National Minimum Wage and National Living Wage rates](https://www.gov.uk/national-minimum-wage-rates) |
| GB | `gb-min-wage-21-plus-2027` | National Living Wage (21 and over) | 13.21 GBP/hour | 2027-04-01~ | announced | [gov.uk National Minimum Wage and National Living Wage rates (April 2027 rates)](https://www.gov.uk/national-minimum-wage-rates) |
| GB | `gb-min-wage-18-20-2026` | National Minimum Wage (18 to 20) | 10.85 GBP/hour | 2026-04-01~2027-03-31 | in force | [gov.uk National Minimum Wage and National Living Wage rates](https://www.gov.uk/national-minimum-wage-rates) |
| GB | `gb-min-wage-18-20-2027` | National Minimum Wage (18 to 20) | 11.27 GBP/hour | 2027-04-01~ | announced | [gov.uk National Minimum Wage and National Living Wage rates (April 2027 rates)](https://www.gov.uk/national-minimum-wage-rates) |
| GB | `gb-min-wage-under-18-2026` | National Minimum Wage (under 18) | 8 GBP/hour | 2026-04-01~2027-03-31 | in force | [gov.uk National Minimum Wage and National Living Wage rates](https://www.gov.uk/national-minimum-wage-rates) |
| GB | `gb-min-wage-under-18-2027` | National Minimum Wage (under 18) | 8.31 GBP/hour | 2027-04-01~ | announced | [gov.uk National Minimum Wage and National Living Wage rates (April 2027 rates)](https://www.gov.uk/national-minimum-wage-rates) |
| GB | `gb-min-wage-apprentice-2026` | Apprentice rate | 8 GBP/hour | 2026-04-01~2027-03-31 | in force | [gov.uk National Minimum Wage and National Living Wage rates](https://www.gov.uk/national-minimum-wage-rates) |
| GB | `gb-min-wage-apprentice-2027` | Apprentice rate | 8.31 GBP/hour | 2027-04-01~ | announced | [gov.uk National Minimum Wage and National Living Wage rates (April 2027 rates)](https://www.gov.uk/national-minimum-wage-rates) |
| DE | `de-min-wage-2026` | Statutory minimum wage | 13.9 EUR/hour | 2026-01-01~2026-12-31 | in force | [Bundesregierung „Mindestlohn jetzt bei 13,90 Euro“](https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-steigt-2391010) |
| DE | `de-min-wage-2027` | Statutory minimum wage | 14.6 EUR/hour | 2027-01-01~ | enacted | [Bundesregierung „Mindestlohn jetzt bei 13,90 Euro“](https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-steigt-2391010) |
| DE | `de-minijob-limit-2026` | Mini-job earnings limit | 603 EUR/month | 2026-01-01~2026-12-31 | in force | [Bundesregierung „Mindestlohn jetzt bei 13,90 Euro“](https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-steigt-2391010) |
| DE | `de-minijob-limit-2027` | Mini-job earnings limit | 633 EUR/month | 2027-01-01~ | enacted | [Bundesregierung „Mindestlohn jetzt bei 13,90 Euro“](https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-steigt-2391010) |
| FR | `fr-smic-2026-12` | SMIC (gross hourly) | 12.51 EUR/hour | 2026-12-01~ | in force | [service-public.gouv.fr, actualité A17008 (26/11/2026)](https://www.service-public.gouv.fr/particuliers/actualites/A17008) |
| FR | `fr-smic-mayotte-2026-12` | SMIC Mayotte (gross hourly) | 9.71 EUR/hour | 2026-12-01~ | in force | [service-public.gouv.fr, actualité A17008 (26/11/2026)](https://www.service-public.gouv.fr/particuliers/actualites/A17008) |
| ES | `es-smi-2027` | Minimum interprofessional wage (14 payments) | 1,286 EUR/month | 2027-01-01~ | announced | [Consejo de Ministros, 17/11/2026 (La Moncloa)](https://www.lamoncloa.gob.es/consejodeministros/resumenes/Paginas/2026/171126-rueda-prensa-consejo-ministros.aspx) |
| TW | `tw-min-wage-month-2026` | Minimum wage (monthly) | 29,500 TWD/month | 2026-01-01~2026-12-31 | in force | [勞動部 最低工資審議會 (2026-09-24)](https://www.mol.gov.tw/1607/1632/1633/99195/) |
| TW | `tw-min-wage-hour-2026` | Minimum wage (hourly) | 196 TWD/hour | 2026-01-01~2026-12-31 | in force | [勞動部 最低工資審議會 (2026-09-24)](https://www.mol.gov.tw/1607/1632/1633/99195/) |
| TW | `tw-min-wage-month-2027` | Minimum wage (monthly) | 30,900 TWD/month | 2027-01-01~ | announced | [勞動部 最低工資審議會 (2026-09-24), 陳報行政院核定](https://www.mol.gov.tw/1607/1632/1633/99195/) |
| TW | `tw-min-wage-hour-2027` | Minimum wage (hourly) | 205 TWD/hour | 2027-01-01~ | announced | [勞動部 最低工資審議會 (2026-09-24), 陳報行政院核定](https://www.mol.gov.tw/1607/1632/1633/99195/) |
| CA | `ca-min-wage-federal-2026` | Federal minimum wage | 18.15 CAD/hour | 2026-04-01~ | in force | [ESDC news release, 24 March 2026](https://www.canada.ca/en/employment-social-development/news/2026/03/government-of-canada-raises-the-federal-minimum-wage.html) |
| AU | `au-national-min-wage-2026` | National Minimum Wage | 26.44 AUD/hour | 2026-07-01~ | in force | [Fair Work Ombudsman media release, 1 July 2026](https://www.fairwork.gov.au/newsroom/media-releases/2026-media-releases/july-2026/20260701-minimum-wage-increase-media-release) |
| HK | `hk-smw-2026` | Statutory Minimum Wage | 43.1 HKD/hour | 2026-05-01~ | in force | [Labour Department, Minimum Wage Ordinance](https://www.labour.gov.hk/eng/news/mwo.htm) |
<!-- TABLE:END -->

## 규칙
- **공식 원문을 읽은 값만** 넣어요. 발표만 읽고 시행령·고시 원문을 못 읽은 값은 `announced`.
- 시작일을 원문에서 못 읽었으면 `note`에 적고, `from`은 원문이 그 값을 시행 중으로 보여 준 날이에요.
- 아직 없는 것(공식 원문 못 읽음): 중국 각 성 최저임금, 일본 도쿄 외 도도부현, 캐나다 각 주, 호주 업종별 최저임금, 싱가포르(일반 최저임금 없음).
- 바뀐 값이나 틀린 곳은 공식 링크와 함께 이슈로 알려 주세요.

## 라이선스
코드 [MIT](LICENSE), 데이터 [CC BY 4.0](LICENSE-DATA.md) ("World Public Values — Oiyo Tech" 와 링크 표기). 법률·급여 자문이 아니에요.
