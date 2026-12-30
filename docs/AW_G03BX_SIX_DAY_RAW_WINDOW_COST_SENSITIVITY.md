# AW-G03BX: SIX DAY RAW WINDOW COST SENSITIVITY

Research-owner: Kanutsanan Pongpanna · 2026-12-30 ICT

Open-Meteo/Copernicus ERA5; NASA Langley POWER Project Hourly API v2.10.6 (accessed 2026-12-30 ICT) [primary publication](https://open-meteo.com/en/docs/historical-weather-api?models=era5). Public data; Open-Meteo CC BY4.0 credit Copernicus ERA5 and Open-Meteo; NASA POWER source/version/date, selected factual values not complete products; no raw redistribution or endorsement.

R67 M02CV six-day public grid label screens 30 vs21 of144. Toy same normalized cost per proxy eligible label: reciprocal denominator yields 1.4286×, not actual operating hour or water cost; source and temporal windows differ, dates not representative. No procurement or LCOW advice; link [NASA hourly](https://power.larc.nasa.gov/docs/services/api/temporal/hourly/).

[JSON](aw_g03bx_six_day_raw_window_cost_sensitivity.json); [tests](../scripts/aw_g03bx_six_day_raw_window_cost_sensitivity.test.mjs). Run `node --test scripts/aw_g03bx_six_day_raw_window_cost_sensitivity.test.mjs`. Accepted result null; source/conditional research only, not weather station.

Next: Only use actual measured energy, accepted water and paid lifetime costs for LCOW comparison.
