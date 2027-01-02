# AW-G03QE — thai rice iot water denominator discrepancy

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** Boonying et al. (2026), [Agriculture DOI 10.3390/agriculture16111235 abstract and Table 5](https://www.mdpi.com/2077-0472/16/11/1235). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Thai operational study abstract and Table 5 report noticeably different irrigation water means: abstract 7638.38 vs 947.38 m³/ha and Table 5 7803.94 vs 6779.75. Table 5 conditional difference1024.19 m³/ha (13.12%). Ratios of Table 5 means yield/water ≈0.651 and0.824 kg/m³, not reported WP4.06/5.12; ratio of means is not mean of ratios, and source partitions/units require raw rows. Section 3 also notes similar irrigation totals across ablations. No local demand, AWG production, or causal savings assigned. Keep all scope conflicts unresolved.

**Reproduce:** [record](aw_g03qe_thai_rice_iot_water_denominator_discrepancy.json), [test](../scripts/aw_g03qe_thai_rice_iot_water_denominator_discrepancy.test.mjs). `node --test scripts/aw_g03qe_thai_rice_iot_water_denominator_discrepancy.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical discrepancies, R289 date/nav and MOF denominator, R290 Salagnac thresholds and R292 DLD DMRT clarification (same R291 study, no raw ANOVA). No station substitutes for AWG or crop clearance.
