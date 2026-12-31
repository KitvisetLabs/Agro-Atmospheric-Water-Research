# AW-M01EV — MATZEN SILICA GEL FOOTPRINT SCOPE

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source-scope / model-only; not field validation.

**Source evidence:** Matzen and Kohlenbach, [Chemical Engineering Journal Advances 29 (March 2027), 101619](https://doi.org/10.1016/j.ceja.2026.101619), publisher full-text index section 3.2 and conclusion. Indexed before this access on 2026-12-31; not asserted published in the 2026 journal issue. The authors used artificial solar input and report 25 experimental cycles. The selected maxima for arid, mild, humid categories correspond to cycles 5, 24, 17 respectively; they are not a distribution or a seasonal mean. Convert using only the authors' 0.7 m² footprint, giving 0.665, 1.155 and 1.386 L/day as normalized equivalents, not measured independent day-long runs. Area definition must be preserved; no footprint–aperture interchange, no outdoor field output. Next: retrieve supplement 11, distinguish cycle duration from 24 h normalization and match irrigation window, footprint and energy boundary before comparison.

**Reproduce**: [machine-readable record](aw_m01ev_matzen_silica_gel_footprint_scope.json); `node --test scripts/aw_m01ev_matzen_silica_gel_footprint_scope.test.mjs` ([arithmetic test](../scripts/aw_m01ev_matzen_silica_gel_footprint_scope.test.mjs)).

**Handoff**: preserve [machine-first owner scope](OWNER_SCOPE_MACHINE_FIRST.md) and [five-lane agricultural priority](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md); no approval to build, operate, consume or claim usable output. This packet tests source boundaries and original arithmetic only.
