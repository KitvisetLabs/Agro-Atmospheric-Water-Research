# AW-M02AQ — Foamed hydrogel fan-assisted yield and electricity break-even

Research owner Kanutsanan Pongpanna. AW-M02 sorbent + machine circulation. Wei, Zhou, Ying, Wang, [primary article preview](https://doi.org/10.1016/j.energy.2026.143135), accessed 2026-12-29; issue label 2026-12-30 (one day ahead of retrieval), preview already accessible, not full access or verified open reuse. No imported source code or figures.

The authors report uptake 1.39/5.04 g/g at 30/90% RH, approaching equilibrium in three hours; uptake is not collected liquid. The forced circulation device uses internal fans. At indoor 25 °C and one sun the reported water yield is 2.95 L/m²/day, 30.5% above its natural convection counterpart. Derived comparator at that stated ratio is about 2.2605, increment 0.6895 L/m²/day. Winter outdoor 1.32 L/m²/day under approximately 553 W/m² is 44.75% of indoor yield; irradiance ratio 55.3%. Without time-integrated irradiance, matched environment and energy inputs these ratios are not a field efficiency comparison.

## Conditional energy sensitivity

For equal accepted fractions and matched gross scope, if natural-convection energy per area/day is E and forced adds E_extra, a lower specific energy requires E_extra/E < .305. A synthetic 0.2 increment improves specific energy; .305 ties and .4 reverses. More generally relative acceptance q requires (1+E_extra/E)/(1.305 q)<1. If q=.8, extra .2 reverses whereas zero extra retains a small advantage. Heat and electricity must be counted consistently (or separately priced); no measured fan energy available in preview, so no actual break-even or classification as passive. Pair this with AW-M02AP latent recovery (Ying et al. [2025](https://doi.org/10.1016/j.enconman.2025.120371)) only as a design alternative, not a matched head-to-head.

## Handoff

`aw_m02aq_foamed_hydrogel_fan_budget.json` and `node --test scripts/check-aw-m02aq-foamed-hydrogel-fan-budget.mjs`. Obtain fan power and operation, solar input, full matched source data, material degradation/leachate and liquid qualification. No field price, water safety or service commitment.
