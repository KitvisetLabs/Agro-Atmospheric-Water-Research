# AW-M01AI — Field dew wiping: incremental cost boundary

**Owner/workstream:** KitvisetLabs, machine-first AW-M01 L3/L5/L8 and G-04; IN_PROGRESS. Source: Soroush Moradi Zavie Kord, Juuso Tuure, Matti Räsänen, Szabolcs Galambosi and Laura Alakukku (2025), [Automatic wiping effect on passive dew collection](https://doi.org/10.1016/j.agrformet.2025.110891), Agricultural and Forest Meteorology 375, 110891, §2.1–2.2, §3.1 Table 2, §4.4. [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), accessed 2026-12-29; factual values and independent calculations only.

## Field evidence and denominators

The Finnish 2024 study used four 0.972 m² panels. Of 70 dew nights in the reported 85-day period, only 54 were used in comparison (technical faults among reasons). Table 2 reports 6.67 mm for wiped roughened foil, 3.92 for unwiped roughened foil, 5.54 for wiped standard and 5.09 for unwiped standard. On equal area the 70.15% gain relative to roughened-only means only 31.04% over the best untreated alternative. Using 1 mm = 1 L/m², actual analyzed raw gain is 2.673 L/panel vs roughened-only and 1.53576 L/panel vs best unwiped. Source inconsistencies: methods and Table 2 row total 85 vs captions 88 days; prose roughened total 3.94 vs table 3.92, July wiped standard prose 0.25 vs table 0.52. Keep table-based scenario, not silently reconcile. One panel per design and missing nights preclude broad ranking. No water quality or long-term usable-water yield measured here.

## Economic counterexample

The authors estimate electronics consumption 0.6–1.3 Wh/day duty-cycled, 2.5–6 Wh/day always-on (not measured whole-system energy). At 85 calendar days, same-panel incremental energy is 0.051–0.51 kWh. Under synthetic 4 THB/kWh and 1 THB/L incremental water value, the maximum remaining cost budget before hardware, maintenance, storage and quality is 1.33176 THB at 0.6 Wh/day, −0.50424 THB at 6 Wh/day. This is a scenario, not local price or LCOW. Less than 100% usable recovery worsens it; excluded failures cannot be assumed to deliver the same advantage. Source notes abrasion and maintenance; no unverified life assumption.

## Handoff and negative control

See [machine record](aw_m01ai_dew_wiping_cost.json) and run `node --test scripts/aw_m01ai_dew_wiping_cost.test.mjs`. Cross-project [R01 water-cost](https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/4993d27ce8cc7bf72de7588daff79083079498c1/research/integration/CROSS_PROJECT_INTEGRATION_R01.md): transfer only the cost-per-usable-output denominator and distinct paid input, not Finnish climate or farm economics. Compare cheapest viable baseline, repair/energy and quality under same period, get actual counts including failures and local water-use approval before any pilot. Conditional factors and failure control are Paṭṭhāna-inspired methodology, not causal theorem. No fabrication, certification, current market or crop-safety conclusion.
