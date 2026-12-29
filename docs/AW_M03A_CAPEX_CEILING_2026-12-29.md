# AW-M03A — inverse LCOW capital-ceiling screen (2026-12-29)

Input main `ead74abfd32d4033675dab52ac776f51168924e0`. Task AW-M03, **MODEL_ONLY, synthetic**. Based on original [AW-M02A discounted water/cost model](AW_M02A_LCOW_MODEL_2026-12-29.md) and [owner cost objective](OWNER_SCOPE_MACHINE_FIRST.md); no sourced real price or measured device input. This complements rather than replaces the published [AW-M01C evidence](AW_M01C_MACHINE_EVIDENCE_2026-12-29.md). All 8 lanes retain distinct evidence needs.

## Method
Given stipulated affordability target p (THB/usable L), and matched lifecycle assumptions, installed capital ceiling = p × present value of usable water − present value of noncapital cost (including energy, operation, end-of-life, salvage, treatment/storage). Negative ceiling means operating cost alone exceeds the target; return null for feasible capital, retain signed diagnostic. Unknown or zero usable production blocks computation. This is a decision threshold, not a market value or investment recommendation. No ranking based on unmatched source data, no purchase approval, zero field results.

Test 3 arbitrary targets (0.75, 1.5, 3 THB/L) against 8 earlier explicitly synthetic scenario fixtures. Illustrative results at 0.75 only: L1 5000 THB, L4 1000, L5 2500 and L6 3800; L2/L3/L8 negative operating-only headroom, L7 blocked by null data. Higher stipulated targets relax ceiling except data-blocked L7. Do not select a machine from these numbers. Use a farmer's actual value/alternative water cost and verified quality/delivery before any decision.

| Lane | Input needed next |
|---|---|
| L1 | Seasonal fog-only usable output, mesh/frame installation and upkeep. |
| L2 | Measured cycle energy, sorbent replacement, usable water. |
| L3 | Night-by-night dew gross and delivered yield, area and lifespan. |
| L4 | Natural-air device full electrical kWh and delivered water. |
| L5 | Paired control material delta, replacement and cleaning. |
| L6 | Renewable power opportunity cost, component replacement, matched demand. |
| L7 | Falsifiable measured mechanism and validated net output; no cost estimate. |
| L8 | First-flush/treatment rejection, quality testing, usable delivery and storage cost. |

## Reproduce and handoff
`node --test scripts/aw_m02_capex.test.mjs`. [Original inversion](../scripts/aw_m02_capex.mjs), [machine-readable outputs](../models/aw_m02_capex_synthetic.json). 18 feasible cases individually inverted and reinserted into the original forward model in memory; six blocked cases retain null. 25 stored tests (24 target cases + one fail-closed test) now part of CI. All three target values and previous costs/volumes are fabricated solely for arithmetic, not Thai prices or machine estimates. Next: acquire cost breakdowns and comparable measured usable yield for at least one natural-condition paired machine comparison, independently validate farmer threshold and alternative supply baseline; keep AW-M03 open. No physical work or weather-station research.
