# AW-M02CJ: Solar irradiance and released fraction are not usable output
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026), [primary source](https://doi.org/10.1016/j.polymertesting.2026.109367). Primary CC BY4.0 PDF https://www.sciencedirect.com/science/article/pii/S0142941826002849/pdf, source measurements and independent arithmetic only. Fig4f §3.3 p7.

Same reported 90-minute window, released water fractions46.1/88.4/97.1% at nominal0.5/1/1.2 kW/m², conditional incident energies .75/1.5/1.8 kWh/m². Relative fraction per incident energy .6147/.5893/.5394 decreases while raw release rises; only if initial load/area common does this order mass per incident energy. No condenser, usable output or economic winner.

## Method and handoff
Source register [JSON](aw_m02cj_park_irradiance_release_ratio.json); run `node --test scripts/aw_m02cj_park_irradiance_release_ratio.test.mjs`. Calculations and adverse controls are original, not local observations. Abhidhamma condition-specific method separates input, condition, inference and unknown, not scientific proof. No actual accepted water or approval.

Next: Obtain paired initial water mass, incident/absorbed energy and actual condensate.
