# AW-M02KB — HABEEBULLAH EVAPORATOR MONTHLY MODEL SCOPE

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Badr A Habeebullah, [Desalination 237(1–3):330–345 (2009), publisher indexed abstract](https://doi.org/10.1016/j.desal.2008.01.025). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Modeled coil condensation estimates use actual meteorological inputs: 509 kg/m² August and 401 kg/m² February monthly. Non-leap calendar normalization 16.419 and 14.321 kg/m²/day, ratio ≈1.1465 rather than monthly ≈1.2693; not observed volume or precise coil geometry. Source proposes byproduct water without dedicated acquisition cost, but extra wall power, handling, treatment, rejected volume and allocation unknown; neither free water nor potability established.

**Reproduce:** [record](aw_m02kb_habeebullah_evaporator_monthly_model_scope.json), [test](../scripts/aw_m02kb_habeebullah_evaporator_monthly_model_scope.test.mjs). `node --test scripts/aw_m02kb_habeebullah_evaporator_monthly_model_scope.test.mjs`.

**Handoff:** Obtain site-specific synchronized collection, wall-energy, treatment rejection, quality and service records with matched baseline and lifetime costs; preserve source/rights and independent checks. All actual acceptance endpoints null. No potable or local irrigation claim.
