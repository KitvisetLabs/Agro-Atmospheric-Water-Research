# AW-M03MK — herrero simulated regenerator boundary

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Matheus Vinicius de Oliveira Herrero (2016), [UTFPR engineering thesis pp47–49](https://riut.utfpr.edu.br/jspui/bitstream/1/7283/1/CP_COEME_2016_2_31.pdf). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

AspenPlus model target was 10 L per 8-hour day and reported modeled 9.6 L/day, 96% target; 1.2 L/hour conditional. The modeled regenerator-only net heat demand fell from 307 to 14.8 W, 95.18% reduction, consistent with rounded stated 95.1%. Heat duty is not whole-device wall electricity; no physical prototype or measured recovery shown. The source also calls for further study of desiccant losses, so quality is held.

**Reproduce:** [record](aw_m03mk_herrero_simulated_regenerator_boundary.json), [test](../scripts/aw_m03mk_herrero_simulated_regenerator_boundary.test.mjs). `node --test scripts/aw_m03mk_herrero_simulated_regenerator_boundary.test.mjs`.

**Handoff:** Machine performance and qualified crop delivery independent. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve R311 Ademola arithmetic, PMU distinct configurations, Panzo micro-prefix, Cerro calendar, Burkina season, Digit grass not Pangola and all earlier holds. No station substitutes for AWG or crop clearance.
