# Korea Public Values · 한국 법정 요율·금액표

**The "this year's number" that AI and people keep getting wrong, with the official source.**
Korea's minimum wage, social insurance rates, income tax brackets, inheritance/gift deductions and VAT credit rates. Every value carries its **statute or notice, official source link and the date it was checked**.

[한국어](README.md) · [Human-readable page](https://tools.oiyo.net/ko/kr-values-ledger/) · Code MIT · Data CC BY 4.0

| Field | Meaning |
|---|---|
| `id` | Stable key, e.g. `min-wage-2027` |
| `number`, `unit` | Machine value: KRW amount or ratio (0..1) |
| `from`, `to` | Period the value applies to |
| `status` | `in-force`, `enacted`, or `announced` (only the announcement was read, not the decree) |
| `basis`, `url`, `checked` | Legal basis, official source, date we read it |

## Use it
- Files: [`data/kr-values.json`](data/kr-values.json), [`data/kr-values.csv`](data/kr-values.csv), schema in [`schema/`](schema/kr-values.schema.json)
- JavaScript (no dependencies): `import { get, on, cite } from "./index.mjs"`; `on("2027-03-01")` returns the values in effect that day.
- AI assistants (MCP): connect `https://api-oiyo.861106.workers.dev/mcp/korea` and call `get_kr_reference_values`. REST: `POST https://api.oiyo.net/v1/reference/kr/values`.

## Rules
Only values whose official text was read. Unknown start dates are never invented (see `note`). The canonical source is `src/data/kr-value-ledger.ts` in [tools-oiyo](https://github.com/yuli3/tools-oiyo), which the calculators also read, so the calculators and this data cannot disagree.

## License and citation
Code [MIT](LICENSE). Data [CC BY 4.0](LICENSE-DATA.md): commercial use allowed, credit required:
`한국 법정 요율·금액표 (Korea Public Values) — Oiyo Tech, https://github.com/yuli3/korea-public-values, CC BY 4.0`.
Legal information, not tax, labor or legal advice.
