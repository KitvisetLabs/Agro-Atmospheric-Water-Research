# AW-M02MI — oliveira rate discrepancy

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Eliezer dos Santos Oliveira (2023), [Revista FT DOI10.5281/zenodo.7818003 §7.4–7.5 and conclusion](https://revistaft.com.br/adaptacao-de-sistema-de-refrigeracao-para-obtencao-de-agua-potavel/). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Source rates differ: abstract and §7.5 .144 L/h; conclusion .114 L/h with unchanged .763 kWh/L. Assuming the printed .11 kWh average is one hour, conditional SEC .76389 vs .96491 kWh/L. Period/duration must be established, not assumed; historical .48 BRL/kWh × .763= .36624 BRL/L vs printed .36, energy-only, not LCOW. Author explicitly says potability analysis was not performed.

**Reproduce:** [record](aw_m02mi_oliveira_rate_discrepancy.json), [test](../scripts/aw_m02mi_oliveira_rate_discrepancy.test.mjs). `node --test scripts/aw_m02mi_oliveira_rate_discrepancy.test.mjs`.

**Handoff:** Machine performance and qualified crop delivery independent. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve R313 Tanzania N150 sign, UPR one-of-three reliability, Chen energy denominators, RO zero-count and all earlier holds. No station substitutes for AWG or crop clearance.
