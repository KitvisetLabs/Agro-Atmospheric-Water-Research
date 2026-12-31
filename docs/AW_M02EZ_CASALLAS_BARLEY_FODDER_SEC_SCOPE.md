# AW-M02EZ — CASALLAS BARLEY FODDER SEC SCOPE

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source scope and conditional analysis, not site validation.

**Source:** Casallas et al. [publisher article abstract](https://doi.org/10.1016/j.compag.2024.108666) reports paired output and power for the two indoor conditions. W/(mL/h) = kWh/L; raw-water quotient 34.7/3.01=11.528 and 34.6/4.93=7.018, in original reported pair order, not independent cross-condition endpoints. For continuous seven days these powers would imply 5.8296/5.8128 kWh, hypothetical not metered week. Illustrative electricity-only cost at a scenario (not current market price) 4 THB/kWh gives 46.113/28.073 THB per raw liter. The measurement boundary is not full system wall energy, cultivation ventilation, treatment, storage, transport or actual crop replacement; no LCOW or cheapest-machine claim. Next recover source power integration, ancillary loads, storage losses and qualified-use denominator.

**Reproduce:** [machine-readable record](aw_m02ez_casallas_barley_fodder_sec_scope.json), [test](../scripts/aw_m02ez_casallas_barley_fodder_sec_scope.test.mjs); `node --test scripts/aw_m02ez_casallas_barley_fodder_sec_scope.test.mjs`.

**Handoff:** read [machine-first scope](OWNER_SCOPE_MACHINE_FIRST.md), [every-cycle Pangola/rice directive](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md) and [R122 crop comparator](AW_G03DZ_BAN_THUM_RICE_STAGE_DEW_SUPPLEMENT_SCOPE.md). Keep actual and conditional quantities distinct, using conditions as research discipline not causal proof. No actual implementation, safety or cost claim.
