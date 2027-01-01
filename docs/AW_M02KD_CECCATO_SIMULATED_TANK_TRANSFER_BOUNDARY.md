# AW-M02KD — CECCATO SIMULATED TANK TRANSFER BOUNDARY

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Francesco Ceccato, [University of Padua undergraduate thesis November2023, primary section4.5.1–4.5.4,4.7 and abstract](https://thesis.unipd.it/retrieve/0ec6cef7-77f7-4660-879b-3b548d909219/Ceccato_Francesco.pdf#page=17). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

A 2023 original simulation links refrigeration dehumidifier, reservoir, PV and irrigation rover; assumed tank4L and dumping0.05L/s imply80 seconds emptying or180 L/h instantaneous transfer, not AWG production. Dehumidifier not physically built, and thesis explicitly excludes training results. Gaussian daily availability assumptions and weather API are not actual water capture; require nonnegative, bounded storage checks, explicit gross capture/quality/transfer declarations and matched baseline. Author general safety assertion is not validation.

**Reproduce:** [record](aw_m02kd_ceccato_simulated_tank_transfer_boundary.json), [test](../scripts/aw_m02kd_ceccato_simulated_tank_transfer_boundary.test.mjs). `node --test scripts/aw_m02kd_ceccato_simulated_tank_transfer_boundary.test.mjs`.

**Handoff:** Obtain site-specific synchronized collection, wall-energy, treatment rejection, quality and service records with matched baseline and lifetime costs; preserve source/rights and independent checks. All actual acceptance endpoints null. No potable or local irrigation claim.
