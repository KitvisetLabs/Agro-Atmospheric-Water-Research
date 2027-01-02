# AW-M01LL — fog influx drip surface boundary

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Herrera-Bórquez, del Río, Pliscoff, Espinoza and Lobos-Roco (2026), [Ecohydrology DOI 10.1002/eco.70288](https://onlinelibrary.wiley.com/doi/10.1002/eco.70288). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Source combines fog collection observations, tree drip and model. Near crest the reported approximate 35 L/m² drip against up to 500 L/m² influx gives a conditional 7% ratio; not the forest-wide ~12% estimate and not mechanical mesh/tank yield. Idealized annual 127 mm at 27% implies ~470 mm annual combined water input on that model denominator, not actual device supply. Machine-first implication: distinguish incoming flux, interception, drainage and storage rather than adopting canopy proxy as machine water.

**Reproduce:** [record](aw_m01ll_fog_influx_drip_surface_boundary.json), [test](../scripts/aw_m01ll_fog_influx_drip_surface_boundary.test.mjs). `node --test scripts/aw_m01ll_fog_influx_drip_surface_boundary.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical discrepancies, R289 date/nav and MOF denominator, R290 Salagnac thresholds and R292 DLD DMRT clarification (same R291 study, no raw ANOVA). No station substitutes for AWG or crop clearance.
