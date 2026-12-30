# AW-M02CW: SIX DAY TIMESTAMP SHIFT SCOPE

Research-owner: Kanutsanan Pongpanna · 2026-12-30 ICT

Open-Meteo/Copernicus ERA5 and NASA Langley POWER Hourly v2.10.6 (accessed 2026-12-30 ICT) [primary publication](https://open-meteo.com/en/docs/historical-weather-api?models=era5). Previously retrieved selected public factual arrays, Open-Meteo CC BY4.0 credit Copernicus/ERA5 and Open-Meteo; NASA POWER version/date attribution, not raw redistribution.

R67 exact public arrays reused, not repeat acquisition. A label pairs same timestamp; alternate dew at start and next radiation label drops last slot daily (138 vs144). ERA5 30/144→29/138, POWER21/144→21/138, not identical denominator; cross-source physical interval unverified. [Source data packet](https://github.com/KitvisetLabs/Agro-Atmospheric-Water-Research/blob/bd30f66f68b95cec1f019c190b8d9badd5ee45b4/docs/aw_m02cv_six_day_machine_threshold_sweep.json); [NASA hourly docs](https://power.larc.nasa.gov/docs/services/api/temporal/hourly/), Open-Meteo preceding-hour mean vs NASA Wh/m², strict invented threshold. No actual machine run or weather forecast.

[JSON](aw_m02cw_six_day_timestamp_shift_scope.json); [tests](../scripts/aw_m02cw_six_day_timestamp_shift_scope.test.mjs). Run `node --test scripts/aw_m02cw_six_day_timestamp_shift_scope.test.mjs`. Accepted result null; machine research, not weather station forecasting.

Next: Get provider interval semantics and adjacent-day padding, matched metered operation. Keep seasonal sampling limits.
