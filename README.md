# World Public Values

**This year's minimum wage, with the official page it comes from.**
Minimum wages for 11 countries and territories. Every value carries its **official source link, the period it applies to, its status and the day it was checked**. Free to use: code MIT, data CC BY 4.0.

[한국어](README.ko.md) · Korea in depth: [korea-public-values](https://github.com/yuli3/korea-public-values)

```mermaid
flowchart LR
  A[Official pages<br/>laws · notices · releases] -->|only values we read| B[(data/world-values.json)]
  B --> C[JSON · CSV · JS]
  B --> D[OIYO calculators<br/>tools.oiyo.net]
  B --> E[MCP / API<br/>AI assistants]
  C --> F[Your payroll app,<br/>spreadsheet or AI answer<br/>with a citation]
```

## Why
| Problem | What this gives you |
|---|---|
| AI answers with last year's minimum wage | Each value has `from` / `to`, so you pick by date |
| "Where does that number come from?" | `basis` + official `url` + `checked` date on every row |
| Announced and enacted values get mixed up | `status`: `in-force` · `enacted` · `announced` |
| One country's page is in a language you can't read | English `label` next to the official `labelLocal` |

## Use it
**Files:** [`data/world-values.json`](data/world-values.json) · [`data/world-values.csv`](data/world-values.csv) (opens in Excel and Google Sheets)

**JavaScript (no dependencies):**
```js
import { get, on, cite } from "./index.mjs";
get("de-min-wage-2027").number;                         // 14.6
on("2027-01-15", { country: "DE", group: "min-wage" }); // what applies that day
cite("fr-smic-2026-12"); // "SMIC (gross hourly) (FR, …): 12.51 EUR/hour from 2026-12-01 — service-public.gouv.fr …"
```

## Values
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

## Rules
- Only values whose **official page was read** go in. A value that was only announced (decree not read yet) is `announced`.
- If the start date was not read, the row says so in `note` and `from` is the date the page shows the value in force.
- Not included yet (no official page read): China's provincial minimum wages, Japan's other prefectures, Canadian provinces, Australian award rates, Singapore (no general minimum wage).
- Spotted a change or a mistake? Open an issue with the official link.

## License
Code: [MIT](LICENSE). Data: [CC BY 4.0](LICENSE-DATA.md) — credit "World Public Values — Oiyo Tech" with a link. Not legal or payroll advice.
