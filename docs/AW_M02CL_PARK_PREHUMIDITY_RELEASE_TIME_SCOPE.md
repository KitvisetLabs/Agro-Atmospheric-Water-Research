# AW-M02CL: Water inventory range versus half-release time range
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026), [primary source](https://doi.org/10.1016/j.polymertesting.2026.109367). CC BY4 publisher §3.3 [article](https://www.sciencedirect.com/science/article/pii/S0142941826002849), Fig S10/Table S5 referenced, individual rows not retrieved.

Same release series across four pre-humidities, inventory range ratio3.97, half-release range ratio1.17; no paired individual Table S5 rows retrieved. Residual 4–12% at90min, distinct from prior irradiance sweep. Range ratios not regression or proof of device cycle capacity. No fabrication or energy advice.

## Method and handoff
[JSON](aw_m02cl_park_prehumidity_release_time_scope.json); run `node --test scripts/aw_m02cl_park_prehumidity_release_time_scope.test.mjs`. Arithmetic and adverse controls are original, not local observations. Abhidhamma condition-specific distinction is methodological only. Actual accepted water remains unknown.

Next: Paired inventory, elapsed-cycle time, metered auxiliary energy and liquid collection.
