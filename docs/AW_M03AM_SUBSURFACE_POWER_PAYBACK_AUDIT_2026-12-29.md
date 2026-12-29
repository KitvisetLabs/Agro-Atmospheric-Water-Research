# AW-M03AM — Modeled subsurface cooling economics: numeric source reconciliation

**Research owner:** Kanutsanan Pongpanna. **Workstream:** AW-M03 L3/L4/L6 and G-04, IN_PROGRESS. Mohammadreza Hasandust Rostami (2026), [Parametric analysis of an energy-efficient atmospheric water harvesting system](https://doi.org/10.1016/j.csite.2026.107646), Case Studies in Thermal Engineering 78:107646, Eq.18, Tables8,10,12, §5.4–5.5; CC BY 4.0, accessed 2026-12-29. Simulation calibrated to a particular Iranian humid site context, not an observed deployed farm system; input data confidential, so not fully reproducible from source.

## Three quantitative holds

1. Equation18 defines printed power saving as proposed power / comparator ×100, actually consumed percentage. At reported example 50.2 W vs345 W, 14.55% consumed, complementary saving 85.45%. This reconciles prose savings85.4–85.8 but not formula label. Table8 comparator total500–600 W at1kg/h, yet energy row300Wh/L and prose total300W; at approximately 1L/h those totals would imply500–600Wh/L, not300. Do not silently choose an SEC denominator.
2. Table10 high-cost proposed component list adds to $11,900 vs printed total $12,400; unknown unlisted $500 or error. No actual site invoices, paid local electricity, cost of quality treatment or maintenance verification.
3. Source Table12 8-coil modeled paybacks6.3 vs14.7 years =57.14% less using VCC denominator; 64-case1.2 vs1.8 =33.33% less, not prose86%. This is arithmetic only, not independent validation of payback. Source model assumptions include stable soil temperature, idealized airflow; no full long-term measurement.

## Continue

[Machine record](aw_m03am_subsurface_power_payback_audit.json); `node --test scripts/aw_m03am_subsurface_power_payback_audit.test.mjs`. [Central R03](https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/2973cf100f65356aa91fa7a0c800a04bc883f63b/research/integration/CROSS_PROJECT_INTEGRATION_R03.md): identical denominator, paid cost and qualified output; KC site soil/water/permit separate. Conditional decomposition and counterexamples; not empirical equivalence across soils or technologies. Next source clarification, matched actual L/kWh including auxiliaries, site-specific soil thermal recovery and qualified water, independently verified lifecycle costs. No excavation, installation, construction or drinking/crop approval.
