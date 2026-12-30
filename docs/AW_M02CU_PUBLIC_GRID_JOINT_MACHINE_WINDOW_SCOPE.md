# AW-M02CU: PUBLIC GRID JOINT MACHINE WINDOW SCOPE

Research-owner: Kanutsanan Pongpanna · 2026-12-30 ICT

Open-Meteo/Copernicus ERA5; NASA Langley Research Center POWER Project, Hourly API v2.10.6 (accessed 2026-12-30 ICT) [primary publication](https://open-meteo.com/en/docs/historical-weather-api?models=era5). Public data; Open-Meteo CC BY4.0 credit Copernicus ERA5 and Open-Meteo; NASA POWER facts with source/version/date; full exact raw hashes retained, no raw NASA product redistributed; not an endorsement.

Actual one-day API payloads independently retrieved; exact SHA256 and selected factual measurements retained. Public coarse regional proxy not farm/site. ERA5 radiation preceding hour mean W/m²; POWER hourly Wh/m² divided by 1h gives numeric label proxy only; timestamp window not proven physically matched. Strict invented thresholds: ERA5 7 joint labels/24, longest6; POWER 0/24 despite9 radiation and13 moisture labels. Shift ERA5 radiation label one step under alternate start convention yields6/23, longest5. No actual PV power, machine eligibility, operating time, yield, cost or weather station. [NASA POWER hourly docs](https://power.larc.nasa.gov/docs/services/api/temporal/hourly/), [NASA referencing](https://power.larc.nasa.gov/docs/referencing/), [Open-Meteo data CC BY4.0](https://open-meteo.com/en//license). Data obtained from NASA Langley POWER project funded by NASA Earth Science Division, Hourly v2.10.6 access2026-12-30; Copernicus ERA5 via Open-Meteo, transformed selected arrays. No raw payload redistribution.

[JSON](aw_m02cu_public_grid_joint_machine_window_scope.json); [tests](../scripts/aw_m02cu_public_grid_joint_machine_window_scope.test.mjs). Run `node --test scripts/aw_m02cu_public_grid_joint_machine_window_scope.test.mjs`. Accepted result null; machine research not weather-station research.

Next: Resolve exact timestamp interval and source grid comparability; pre-register months/threshold sweeps and independent measured machine conditions.
