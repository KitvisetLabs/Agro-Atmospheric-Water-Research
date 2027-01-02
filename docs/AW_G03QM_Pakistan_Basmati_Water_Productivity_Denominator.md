# AW-G03QM — pakistan basmati water productivity denominator

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** Ali et al. (2025), [Sarhad Journal of Agriculture 41(1),383–395; DOI 10.17582/journal.sja/2025/41.1.383.395](https://researcherslinks.com/articles/impact-of-water-management-techniques-on-yield-10859). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Table3 two-year Pakistani clay-loam basmati CF vs AWD15 gives water input1156 vs725.6 mm. Difference430.4mm=688640L/rai conditional seasonal total input, not measured irrigation replacement: methods define total input as irrigation plus rain although text calls it total irrigation. Printed WP0.387→0.630 kg/m³ is 62.79% increase from baseline, not prose38.7%; inverse water-per-kg reduction38.57% approximately matches prose. Hold denominator consistency, no local operational setting or AWG sizing from total water input alone.

**Reproduce:** [record](aw_g03qm_pakistan_basmati_water_productivity_denominator.json), [test](../scripts/aw_g03qm_pakistan_basmati_water_productivity_denominator.test.mjs). `node --test scripts/aw_g03qm_pakistan_basmati_water_productivity_denominator.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve prior discrepancies, including R292 DLD, R293 Thai IoT, R294 runtime, R295 Red River/Toraja, R296 Ibadan/Bukidnon. No station substitutes for AWG or crop clearance.
