# AW-G03BY: SIX DAY CONTIGUOUS STARTUP SCOPE

Research-owner: Kanutsanan Pongpanna · 2026-12-30 ICT

Open-Meteo/Copernicus ERA5 and NASA Langley POWER Hourly v2.10.6 (accessed 2026-12-30 ICT) [primary publication](https://open-meteo.com/en/docs/historical-weather-api?models=era5). Previously retrieved selected public factual arrays, Open-Meteo CC BY4.0 credit Copernicus/ERA5 and Open-Meteo; NASA POWER version/date attribution, not raw redistribution.

R67 archive label sequences strict20/300, contiguous runs reset at sampled date boundary. Hypothetical one/two labels startup per run leaves ERA5 25/21 vs POWER18/15, equal-cost reciprocal denominator relative ratios25/18 and21/15, no actual startup, power or accepted liters. [R67 source](https://github.com/KitvisetLabs/Agro-Atmospheric-Water-Research/blob/bd30f66f68b95cec1f019c190b8d9badd5ee45b4/docs/aw_m02cv_six_day_machine_threshold_sweep.json), [NASA](https://power.larc.nasa.gov/docs/services/api/temporal/hourly/). Sample days nonrandom, no annual estimate.

[JSON](aw_g03by_six_day_contiguous_startup_scope.json); [tests](../scripts/aw_g03by_six_day_contiguous_startup_scope.test.mjs). Run `node --test scripts/aw_g03by_six_day_contiguous_startup_scope.test.mjs`. Accepted result null; machine research, not weather station forecasting.

Next: Measure actual startup delays, duty, energy, qualified water and actual cost; no sizing advice.
