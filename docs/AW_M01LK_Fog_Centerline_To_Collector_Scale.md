# AW-M01LK — fog centerline to collector scale

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Schemenauer and Joe (1989), [Atmospheric Research DOI 10.1016/0169-8095(89)90036-7 abstract](https://www.sciencedirect.com/science/article/abs/pii/0169809589900367). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Northern Chile field measurements: centerline mesh capture about 66%, dropping to 26% under differently conditioned low wind measurements. Whole collector output was 2.9-fold below a prediction based on centerline capture and upstream wind. Merely dividing 66% by 2.9 gives 22.76%, not a recalibrated exact whole-collector efficiency; authors estimate about 20%. Local geometry and storage losses require direct metering. No water volume or annual yield from these efficiencies alone.

**Reproduce:** [record](aw_m01lk_fog_centerline_to_collector_scale.json), [test](../scripts/aw_m01lk_fog_centerline_to_collector_scale.test.mjs). `node --test scripts/aw_m01lk_fog_centerline_to_collector_scale.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical discrepancies, R289 date/nav and MOF denominator, R290 Salagnac thresholds and R291 DLD P-sign. No station substitutes for AWG or crop clearance.
