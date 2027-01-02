# AW-M02MF — pmu early test cost boundary

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Fawaz Al-Rushaid, Abdullah Al-Arfaj, Moad Al-Ruwaili and Omar Al-Tamimi (2019), [PMU senior design report, §5.4.1 and Table 11](https://www.pmu.edu.sa/attachments/academics/pdf/udp/coe/dept/me/design-atmospheric-water-generator.pdf). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

The early test gave 15 mL in seven hours; arithmetic rate is 2.142857 mL/h, or conditional 0.051429 L/24h only under constant rate. The later project BOM adds to 871 SAR, matching its printed total. Its hardware and early output are not matched configurations. Do not divide that BOM by extrapolated early water or infer sustained operation, recovered eligible water or lifetime cost.

**Reproduce:** [record](aw_m02mf_pmu_early_test_cost_boundary.json), [test](../scripts/aw_m02mf_pmu_early_test_cost_boundary.test.mjs). `node --test scripts/aw_m02mf_pmu_early_test_cost_boundary.test.mjs`.

**Handoff:** Machine performance and qualified crop delivery independent. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve R310 event/calendar, UTM time, batch energy, EC/quality, crop rank and group/geometry, all earlier holds. No station substitutes for AWG or crop clearance.
