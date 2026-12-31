# AW-M03FC — TOMASZKIEWICZ DEW WETTED AREA SCOPE

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source scope and conditional analysis, not site validation.

**Evidence:** Tomaszkiewicz et al. [source](https://doi.org/10.1016/j.agrformet.2016.09.009), [§3.4 p419](https://scholarworks.aub.edu.lb/server/api/core/bitstreams/7749216d-ea1f-4033-b8dd-f2c6eb93b73c/content#page=9) reports water delivery depth equivalences .46 versus 16.4 mm for 60 and 10 cm wetted diameters with 0.129 L on 1 m² condenser. Recompute circular area πd²/4, uniform water depth L/m² = mm. 0.45624 mm vs 16.425 mm, depth 36× as area shrinks 36× while volume is conserved. This describes a geometry-only comparator; actual soil wetting pattern, infiltration, spatial variability and root uptake unknown. No scaling instruction or proof of irrigation sufficiency; distinguish collection area and wetted area. Next test independent volume conservation and measure delivered-to-root water under crop-specific conditions, no local conclusion from this foreign site.

**Reproduce:** [machine-readable record](aw_m03fc_tomaszkiewicz_dew_wetted_area_scope.json), [test](../scripts/aw_m03fc_tomaszkiewicz_dew_wetted_area_scope.test.mjs); `node --test scripts/aw_m03fc_tomaszkiewicz_dew_wetted_area_scope.test.mjs`.

**Handoff:** read [machine-first scope](OWNER_SCOPE_MACHINE_FIRST.md), [every-cycle Pangola/rice directive](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md) and [R121 crop comparator](AW_G03DY_PANGOLA_RICE_AWG_DEMAND_BOUNDARIES.md). Keep field, modeled and conditional quantities distinct; conditioning as research discipline rather than causal proof. No actual implementation, safety or cost claim.
