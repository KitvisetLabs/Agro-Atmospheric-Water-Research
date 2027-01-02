# AW-M04LK — Iranshahr Water Index Normalization Hold

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Afsane Chavoshani, Sara Payam, Marziye Moradgholi, Fatemeh Dostcom, Zahra Khodayari, Ahmad Azizi and Ahmad Dahani (2026), [J Adv Environ Health Res 14(1):18–25 DOI10.34172/jaehr.1420 Eq1 Tables1–4](https://jaehr.muk.ac.ir/article_242848_20896751e7c62fc6f6cfc1d87f8674dc.pdf). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Source chemical quality report prints 30 AC units in abstract, 13 numbered rows in Table4; relationship unresolved. Table1 weights total31 and listed relative weights sum2.69 instead of 1 under Eq1; do not adopt WQI classification without raw calculation. Conditional Eq5 SAR from the reported mean concentrations (meq/L via equivalent weights Na22.99, Ca20.039, Mg12.1525) is 2.70, distinct from modeled SAR mean17.38; nonlinear aggregation prevents equating them. No microbiology or site treatment decision. Keep raw rows, model, and sampling scope held.

**Reproduce:** [record](aw_m04lk_iranshahr_water_index_normalization_hold.json), [test](../scripts/aw_m04lk_iranshahr_water_index_normalization_hold.test.mjs). `node --test scripts/aw_m04lk_iranshahr_water_index_normalization_hold.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve historical holds including R297–R304. No station substitutes for AWG or crop clearance.
