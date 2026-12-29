# G-02A — Northeast Thailand weather-source manifest and availability check (2026-12-29)

**Evidence class:** source-verified station metadata and reported summary observation count; derived calendar arithmetic, not downloaded hourly observations. **Task:** G-02, G-01, L1–L8. Input commit `b339d7d43ed0c32f12e6f47041678905776a232a`. Accessed: 2026-12-29. Scope: candidate regional stations around Maha Sarakham and neighboring provinces; target farm coordinates have not been confirmed.

## Candidate station shortlist

The Thai Meteorological Department (TMD), [July 2023 agricultural climate impact report, station list pp. 9–10](https://tmd.go.th/media/climate/climate-events/july2023.pdf#page=13), reports the following stations, source coordinates at one arc-minute precision, elevations and initial data years. Decimal coordinates below are our conversion (degrees + minutes/60), not new GPS measurements. TMD report's redistribution terms not verified; metadata facts only, no report or station data reproduced.

| Candidate | Province | Latitude N | Longitude E | Elevation m | Listed initial data year |
|---|---|---:|---:|---:|---:|
| Kosum Phisai | Maha Sarakham | 16.250000 | 103.066667 | 153 | 1966 |
| Khon Kaen | Khon Kaen | 16.433333 | 102.833333 | 165 | 1951 |
| Tha Phra | Khon Kaen | 16.333333 | 102.816667 | 166 | 1969 |
| Roi Et | Roi Et | 16.050000 | 103.683333 | 140 | 1951 |
| Roi Et (separate starred agrometeorological entry in TMD table) | Roi Et | 16.066667 | 103.616667 | 154 | 1984 |

[TMD current Maha Sarakham weather page](https://www.tmd.go.th/en/weather/province/maha-sarakham) and [Roi Et page](https://tmd.go.th/en/weather/province/roi-et) are live references, not historical hourly archives (TMD, access 2026-12-29; terms not verified). Do not equate a TMD location, its AWS, an agrometeorological station or an airport station without a provider identifier and station-history crosswalk. Initial data year is not proof of complete hourly coverage or of a particular variable record. No farm distances are asserted before coordinates are confirmed.

## Quantitative availability screen: separate Roi Et Airport example

TMD Ubon Meteorological Center, [Aerodrome climatological summary, Roi Et Airport (ICAO VTUV), 2015–2021](https://ubonmet.tmd.go.th/files/AeroMet/Climatological_Information/VTUV/meteorological_elements_summary.pdf#page=1), gives total observations = 27,547 and period 2015–2021 (source summary; source terms not verified; no raw data imported). The PDF summary shows unavailable/overflow fields and blank precipitation cells; blank cells are not zeros.

For a nominal hourly grid covering all seven full UTC calendar years, from 2015-01-01 inclusive to 2022-01-01 exclusive:
- Calendar days = 7 × 365 + 2 leap days (2016, 2020) = 2,557 days.
- Nominal slots = 2,557 days × 24 h/day = 61,368 h.
- Reported summary observations / nominal slots = 27,547 / 61,368 = 0.4488821536 (44.89%).
- Conditional bound: **if** the report's total is the entire record count in that full interval and one record cannot fill more than one hourly slot, at most 44.89% of the grid could be covered by distinct observations and at least 33,821 slots would have no record. Multiple reports in an hour or missing per-variable measurements could reduce coverage further. The assumptions are unverified; this ratio is **not a measured hourly completeness rate**. It would be invalid for a partially covered reporting period, another aggregation basis, or summaries representing multiple hours.

Arithmetic reproduction: `python -c "from datetime import date; h=(date(2022,1,1)-date(2015,1,1)).days*24; print(h,27547/h, h-27547)"` should print 61368, 0.4488821535653761, 33821. The airport is a separate candidate not automatically linked to either Roi Et station above.

## Hourly retrieval route and unit contract

Menne, Matthew J.; Noone, Simon; Casey, Nancy W.; Dunn, Robert H.; McNeill, Shelley; Kantor, Diana; Thorne, Peter W.; Orcutt, Karen; Cunningham, Sam; Risavi, Nicholas (2023), [Global Historical Climatology Network-Hourly (GHCNh), version 1](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C01688), NOAA NCEI, DOI [10.25921/jp3d-3v19](https://doi.org/10.25921/jp3d-3v19), [CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/) for NOAA-produced data according to the metadata record (accessed 2026-12-29). The product lists air temperature, dew point, relative humidity, wind, pressure and precipitation among covered variables. Use the [NCEI station/data search](https://www.ncei.noaa.gov/access/search/datasets/global-historical-climatology-network-hourly/) to resolve station identifiers and available years. This is a catalog-level source, not verification that any listed Thai station is present or has a specific variable. No solar radiation guarantee is given; separate radiation provider and access/licensing evidence required. NOAA explicitly provides no data completeness warranty. Cite exact subset and access date upon acquisition.

Canonical hourly fields to seek: UTC timestamp plus derived local Asia/Bangkok (+07:00); air temperature °C; dewpoint °C; RH % (not fraction); wind speed m/s and direction degrees; precipitation mm with accumulation interval and QC; irradiance W/m² or interval radiation Wh/m² with time basis stated; surface pressure hPa if available. Normalize from actual upstream units only after reading variable metadata and QC flags. Do not assume one report per hour; define deduplication/aggregation before reporting coverage. For each station-year-variable, report distinct qualified hourly bins / expected UTC bins separately; retain missing/QC flags rather than fill with zero.

## Handoff

See [machine-readable source manifest](g02a_station_manifest_2026-12-29.json). G-02 remains IN_PROGRESS: next obtain approved farm coordinates, resolve distinct station IDs from official source records, retrieve rights-cleared hourly data with exact station/date/subset and checksum; identify time-variable completeness and missingness before modeling yield or cost. For solar radiation, identify a separately sourced product and document resolution and licence. If none is available, record it as missing. No water yields, LCOW estimates or actual weather observations were fabricated or measured.
