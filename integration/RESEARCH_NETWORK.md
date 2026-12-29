# Research Network Integration Contract

## Purpose
Enable useful two-way collaboration with all relevant KitvisetLabs repositories without forcing unrelated theories into this project.

## Connected repositories
- UQPU-GPU-Replacement-Research: computational optimization, simulation workflows, uncertainty quantification, and reproducible scientific computing.
- Quantum-Gravity-Research: shared standards for hypothesis discipline, mathematical consistency, falsifiability, and evidence classification. No quantum-gravity mechanism is presumed relevant to atmospheric water harvesting.
- Contactless-Propulsion-Research: energy conversion, thermal management, materials, power electronics, and instrumentation, where a specific engineering dependency exists.
- Future repositories: connect by adding a documented interface and named work package.

## Integration workflow
1. State the concrete question or shared resource.
2. Link exact issue, file, dataset version, or commit in both repositories.
3. Define input/output formats, units, assumptions, and owner.
4. Preserve provenance and licensing.
5. Record results in both project worklogs and update both main-page status summaries.
6. Review whether the integration improves a measurable outcome.

## Candidate shared work
- UQPU: optimize sorbent cycle timing, condenser geometry, energy dispatch, uncertainty propagation, and multi-objective cost/yield tradeoffs.
- Propulsion/energy project: share validated thermal management, power conversion, materials durability, and sensor calibration methods when applicable.
- Quantum Gravity project: share research integrity and falsification frameworks only; open a physics task only if a concrete, testable mechanism is proposed.
- Biomass/pangola work: investigate agricultural residues as sorbent precursors, biochar, or low-cost structural materials only after characterization, contaminant/leaching tests, and lifecycle assessment.

## Non-negotiable safeguards
No cross-repository claim transfer without checking context and evidence level. No simulation result presented as field performance. No unapproved external spending, hazardous experiment, or deployment.

## Pangola interface AW-G03A (2026-12-29)
The [historical study and demand screen](../docs/AW_G03A_FARMER_DEMAND_2026-12-29.md) documents source/limitations. Pangola repo may provide crop/stage and site identifier (privacy-safe), `irrigated_area_m2`, `net_root_zone_deficit_mm_day` (after effective rain and available moisture), `field_application_efficiency`, `other_water_available_at_field_inlet_L_day`, demand daily/time window, intended-use water quality, measurement Method/source version, actual marginal water productivity/value only when independently measured. AWG returns `required_usable_L_day`, verified actual output at same field inlet/time boundary and cost-per-usable-L with uncertainty; unknown is null. No assumed overlap of sites, no water-only effect from combined management, no transfer of wastewater quality assessments. Current interface is synthetic; cite both source records before actual integration.

- 15:20 reciprocal source packet verified: [Pangola PG-TASK-015/016/018, Kalasin 2007 historical economics](https://github.com/KitvisetLabs/Pangola-Grass/blob/b8eb7b375faff3af72c39acf029dad2beb0b0a4f/research/operations/PG_KALASIN_2007_HISTORICAL_GROWER_ECONOMICS_2026-12-29.md), commit b8eb7b375faff3af72c39acf029dad2beb0b0a4f, [CI](https://github.com/KitvisetLabs/Pangola-Grass/actions/runs/52481285435). It independently reconciles historic study prices/costs and water constraints; no metered irrigation volume, no present farm price or marginal water value. This is the exact repository-side reference for AW-G03A, not a source of real water-demand estimates.

## KC R07 / AW-M03D separate reserve interfaces
- [KC reference](https://github.com/KitvisetLabs/Ketskaew-Chulamani-Research/blob/beb2b924cce023de6c72c076a616ed788e0e087f/02-Design-and-Architecture/pre_feasibility/daily_reserve_fixture.json) and [AW-M03D](../docs/AW_M03D_IRRIGATION_RESERVE_2026-12-29.md) distinguish fresh usable daily inflows from gross feature circulation or field demand. Separate sites and timings, only matched valid units; actual amounts unknown. KC focus real construction site and net makeup, AWG focus farmer usable field-inlet supply. Link exact source and CI before integration.
