# AW-M02A — unit-safe lifecycle water-cost model, 2026-12-29

Input main: `9eceda846b230f40c993f6b6bf6c28f6bc0f90d3`. Status **MODEL_ONLY / synthetic arithmetic research**, no machine, energy, price, field, water-quality or feasibility measurement. Task AW-M02; [owner machine-first scope](OWNER_SCOPE_MACHINE_FIRST.md); [economics methodology](ECONOMICS_AND_FARMER_ACCESSIBILITY.md); [AW-M01A machine evidence](AW_M01A_MACHINE_EVIDENCE_2026-12-29.md). Natalie Gayoso, Emily Moylan, Wenny Noha, Jingjing Wang and Anjali Mulchandani (2024), [Techno-Economic Analysis of Atmospheric Water Harvesting Across Climates](https://doi.org/10.1021/acsestengg.4c00098), motivates comparing full lifecycle and energy-source scenarios; their study is a condensation-unit model, not a Thai field price. CC BY-NC-ND 4.0 article; this is an original implementation, no third-party paper figures, data or code copied.

## Calculation and units
For each year y, net usable L = gross collected minus internal process water, quality-rejected water, and delivery loss (must be mutually exclusive volumes). Keep electrical and thermal kWh separate, multiply each by its declared THB/kWh cost, and account for installed capex, annual maintenance, consumables, labor, replacement, treatment/storage, additional costs, disposal and explicit salvage credit. Do not double-count purchased PV capex and power tariff; existing PV still has an opportunity cost. Discount both costs and delivered usable water by (1+r)^y, add installed initial capex, divide cost PV by water PV. Real projects must declare discount-rate basis and lifetime. Unknown is null, not zero. Negative costs/volumes are rejected, zero delivered water has no LCOW. The model does not treat recirculated water as new collection.

## Reproduction
Run `node --test scripts/aw_m02_lcow.test.mjs` at repository root (Node ≥18; actual CI logs Node version). [Model code](../scripts/aw_m02_lcow.mjs), [fixtures](../models/aw_m02_synthetic_fixtures.json), [synthetic results](../models/aw_m02_synthetic_results.json). Every fixture explicitly synthetic; test arithmetic and fail-closed data gates only. Comparison refuses unequal ambient scenario, boundary, intended use or evidence class. It produces illustrative results without a real-world ranking.

| Lane | Bounded increment and real evidence gap |
|---|---|
| L1 | Passive-cost fixture: nonzero capital/O&M despite zero purchased energy; real mesh area/fog duration/site yield and lifetime missing. |
| L2 | Sorbent paid heat and replacement accounting; actual regeneration energy, durability and usable yield missing. |
| L3 | Lower dew yield with fixed cost demonstrates denominator sensitivity; full diurnal series missing. |
| L4 | Condenser reference arithmetic with explicit energy and water losses; actual device inefficiency curves/costs needed. |
| L5 | Hypothetical gross output change paired with extra surface capex; no material performance measured. |
| L6 | Purchased renewable energy scenario includes capex and maintenance; real irradiance/dispatch/energy opportunity cost unverified. |
| L7 | Null yield causes BLOCKED_DATA; no new physical mechanism or claim. |
| L8 | Treatment rejection plus additional costs explicitly lower usable delivery and increase synthetic LCOW; quality certification is absent. |

Example numbers are invented solely to test arithmetic, not predictions of farmer costs. Next: expand AW-M01 actual sources; bind field/lab observations to the model using traceable units and quality evidence. Do not claim cheapest until comparable system evidence, seasonal availability, usable quality and lifetime costs exist. Separate Thai agriculture from Chulamani feature circulation/makeup; no site or build authorization.

## Handoff
Read README, TASK_BOARD, WORKLOG, AW-M01A and this document. Re-run tests and record actual CI state before data additions. Replace synthetic values only with sourced measured/clearly modeled inputs, preserve evidence class, source creator, DOI/URL/version/rights/date at point of use; capture per-lane missing variables. AW-M02A is a cross-lane scaffold, not completion of every lane.
