# AW-M01LU — hipler juvik tip calibration scope

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Viola Hipler, Hendrik Andersen, Robert Spirig, Roland Vogt, Stuart Piketh, Bianca Adler and Jan Cermak (2026), ACP 26, §2.2/§3, DOI 10.5194/acp-26-14367-2026, [Copernicus primary research, CC BY 4.0](https://acp.copernicus.org/articles/26/14367/2026/acp-26-14367-2026.html). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Physical Juvik collectors used for fog-event identification are described with 2 mL tipping increments and a manuscript-reported 20 mL/mm. Ten tips per reported mm; projected silhouette 515.6 cm² implies 0.3879 L/m² per mm if gauge depth is the recorded input. Applying this conditionally to R301 Forzini's 155 mm yields 60.124 L/m²/year, neither the previous printed Eq 2.1 result 601.94 nor table 1550. The article uses two stations and partially overlaps the source dataset, so this clarifies a gauge-volume candidate, not independent replication or reconciliation across all 13 stations. Hold original Forzini raw channel/units and range conflict; no contacting authors. Actual fog collection is distinct from the meteorological classification in the study.

**Reproduce:** [record](aw_m01lu_hipler_juvik_tip_calibration_scope.json), [test](../scripts/aw_m01lu_hipler_juvik_tip_calibration_scope.test.mjs). `node --test scripts/aw_m01lu_hipler_juvik_tip_calibration_scope.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical holds including R297–R301. No station substitutes for AWG or crop clearance.
