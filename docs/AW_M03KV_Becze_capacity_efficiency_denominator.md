# AW-M03KV — Becze capacity efficiency denominator

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Charles Becze, James Ball, David Blatt, Michael J. Flynn, Gary Fong, Kean Wing Kin Lam, Richard Teltz (2015), [US9039816B2 patent](https://patents.google.com/patent/US9039816B2/en). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Background description distinguishes drying efficiency (ratio of exposed and removed water, phrased ambiguously) from water extracted per unit desiccant mass. Synthetic 10 kg water exposure, 2 kg captured, 4 kg desiccant: removed/exposed 0.20; inverse exposed/removed 5; capacity 0.50 kg/kg. Disallow treating inverse ratio as fractional efficiency or capacity as delivered liters. No measured sorbent performance, operating chemistry or concentration prescription.

**Reproduce:** [record](aw_m03kv_becze_capacity_efficiency_denominator.json), [test](../scripts/aw_m03kv_becze_capacity_efficiency_denominator.test.mjs). `node --test scripts/aw_m03kv_becze_capacity_efficiency_denominator.test.mjs`.

**Handoff:** Obtain site-specific synchronized collection, wall-energy, treatment rejection, quality and service records with matched baseline and lifetime costs; preserve source/rights and independent checks. All actual acceptance endpoints null. No potable or local irrigation claim.
