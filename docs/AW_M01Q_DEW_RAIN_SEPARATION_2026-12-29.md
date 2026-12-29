# AW-M01Q — dew and rain rank reversal in passive collectors

L1/L3/L5/L7/L8. Primary [Kord et al., Agricultural and Forest Meteorology 356,110180 (2024)](https://doi.org/10.1016/j.agrformet.2024.110180), [University of Helsinki repository metadata](https://researchportal.helsinki.fi/en/publications/geometry-and-surface-manipulation-impact-on-passive-dew-and-rain-/); field 75 days in Helsinki (2022), 43 dew events, gravity-drained collection. Source data by request, full raw series not acquired. No surface-treatment or physical build instructions.

Reported dew: standard and roughness variant 3.4 mm each, wire 3.0 mm, ridge 2.7 mm, with source stated average reductions wire 16%, ridge 24%. Ratio of rounded cumulative totals gives 11.76% and 20.59% lower, so retain both summaries: could differ by daily weighting, rounding or selection; cannot isolate cause without raw pairs. Standard per elapsed day is 0.0453 mm while per dew event is 0.0791 mm; one mm depth over 1 m² equals one litre if source area basis is matched. Comparing per-event to per-day without adjustment is invalid. Source model overpredicted drained dew especially low events; trapped droplets are not delivered water.

Source wire panel rain total 56.3 vs standard 52.0 mm = +4.3 or +8.27%, yet its dew was lower 0.4 mm. If same area/period, combined rain+dew budgets 59.3 vs 55.4 mm, +3.9 mm **reverses** the pure-dew ranking. This is real source-specific arithmetic, not a forecast. Rainfall is a separate water supply and must not inflate AWG atmospheric vapor productivity/LCOW. Source surface roughness effect conditional, not global superiority. No local water chemistry, actual field outputs or auxiliary costs.

## Method and next decision

[Paṭṭhāna 1.1 §§27.1,34.1](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) inspires separation by condition and willingness to reject a preferred design. Actual reversal tests the belief that higher aggregate collection means better AWG. Preserve both water ledgers and time denominators; next matched field event types, collected vs retained volumes, accepted quality and full paid costs under qualified review. No physical experiment or recommended local modification here.

[Selected facts and test](aw_m01q_dew_rain.json); `node --test scripts/aw_m04_dew_rain.test.mjs`.
