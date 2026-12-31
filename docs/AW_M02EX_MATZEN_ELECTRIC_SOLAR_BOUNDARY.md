# AW-M02EX — MATZEN ELECTRIC SOLAR BOUNDARY

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source-scope / model-only; not field validation.

**Source evidence:** Matzen and Kohlenbach [publisher version](https://doi.org/10.1016/j.ceja.2026.101619), abstract and §3.2: reported electrical energy demand 172–371 Wh/L and solar productivity 0.15–0.29 L/kWh. Converting and inverting the two ranges gives 0.172–0.371 electrical kWh/L and 3.448–6.667 incident solar kWh/L. The reciprocal range reverses endpoints. These are separate reported aggregates, not paired per-cycle observations; do not combine their extremal endpoints as a measured SEC or price solar input at retail electricity. Synthetic electricity-only cost at 4 THB/kWh ranges 0.688–1.484 THB/raw L before all other costs, and is not a current tariff or qualified cost. Next acquire cycle-specific electrical load, aperture input and usable-water qualification; no current economic ranking.

**Reproduce**: [machine-readable record](aw_m02ex_matzen_electric_solar_boundary.json); `node --test scripts/aw_m02ex_matzen_electric_solar_boundary.test.mjs` ([arithmetic test](../scripts/aw_m02ex_matzen_electric_solar_boundary.test.mjs)).

**Handoff**: preserve [machine-first owner scope](OWNER_SCOPE_MACHINE_FIRST.md) and [five-lane agricultural priority](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md); no approval to build, operate, consume or claim usable output. This packet tests source boundaries and original arithmetic only.
