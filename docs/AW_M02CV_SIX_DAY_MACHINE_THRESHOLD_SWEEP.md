# AW-M02CV: SIX DAY MACHINE THRESHOLD SWEEP

Research-owner: Kanutsanan Pongpanna · 2026-12-30 ICT

Open-Meteo/Copernicus ERA5; NASA Langley POWER Project Hourly API v2.10.6 (accessed 2026-12-30 ICT) [primary publication](https://open-meteo.com/en/docs/historical-weather-api?models=era5). Public data; Open-Meteo CC BY4.0 credit Copernicus ERA5 and Open-Meteo; NASA POWER source/version/date, selected factual values not complete products; no raw redistribution or endorsement.

Six nonrandom mid-month UTC dates selected before five additional data pulls: Jan15, Feb15, Apr15 (previously examined), May15, Aug15, Sep15 2025. Actual 12 public responses, each 24 valid labels; 144 per provider, exact response SHA. Strict predetermined thresholds dew>18/20/22 and radiation numeric>200/300/500. At20/300 joint ERA5 30/144 vs POWER21/144 (April7 vs0); full sweep retained, no seasonal/yearly extrapolation. Repeated April selected arrays identical, raw hash differs due response metadata; not exact byte reproducibility. ERA5 radiation preceding-hour mean W/m²; POWER Wh/m² hourly source, physical interval not aligned. Coarse region proxy, not owner site, no machine operation/accepted water. [NASA POWER documentation](https://power.larc.nasa.gov/docs/services/api/temporal/hourly/), [referencing](https://power.larc.nasa.gov/docs/referencing/), [Open-Meteo CC BY4.0](https://open-meteo.com/en//license). NASA Langley POWER Project funded through NASA Earth Science Division, Hourly v2.10.6, accessed 2026-12-30; Copernicus ERA5 via Open-Meteo, transformed numeric facts.

[JSON](aw_m02cv_six_day_machine_threshold_sweep.json); [tests](../scripts/aw_m02cv_six_day_machine_threshold_sweep.test.mjs). Run `node --test scripts/aw_m02cv_six_day_machine_threshold_sweep.test.mjs`. Accepted result null; source/conditional research only, not weather station.

Next: Resolve physical intervals, local calendar boundaries, matched measured power/operation and independent seasonal sample; no weather forecasting.
