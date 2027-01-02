# AW-G03QU — peru rice awdcrop irrigation vs et

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** Lia Ramos-Fernández et al. (2024), Remote Sensing 16(20), 3882, Table 5 and §4, [MDPI publisher, CC BY 4.0](https://www.mdpi.com/2072-4292/16/20/3882). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

The Peru plot study coupled field observations with remote-sensing and AquaCrop modeling. Table 5 lists continuous flood (1997 mm irrigation) and AWD10 (1434 mm) with equal 169 mm rainfall. The conditional irrigation difference is 563 mm = 900,800 L/rai; irrigation reduction 28.19%, whereas estimated crop ET reduction 6.80% and grain-yield reduction 2.07% are distinct denominators. The ratio of source mean yields to irrigation gives 0.702 and 0.957 kg/m³, consistent with rounded table WUE. Neither estimated ET nor the external irrigation comparison establishes Thai demand, an AWD setpoint, water qualification or marginal AWG service.

**Reproduce:** [record](aw_g03qu_peru_rice_awdcrop_irrigation_vs_et.json), [test](../scripts/aw_g03qu_peru_rice_awdcrop_irrigation_vs_et.test.mjs). `node --test scripts/aw_g03qu_peru_rice_awdcrop_irrigation_vs_et.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical holds including R297–R300. No station substitutes for AWG or crop clearance.
