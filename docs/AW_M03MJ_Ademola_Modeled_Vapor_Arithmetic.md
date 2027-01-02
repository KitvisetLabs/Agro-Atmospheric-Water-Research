# AW-M03MJ — ademola modeled vapor arithmetic

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Adeyanju Anthony Ademola (2020), [CSME Congress paper §4.1 pp.6–7](https://librarydocs.vre3.upei.ca/islandora/object/csme2020%3A159/datastream/PDF/download/csme2020%3A159.pdf). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

The reported vapor difference × mass-flow arithmetic is inconsistent with its printed 0.605 kg/h. Explicit recalculation gives 0.5139576 kg/h, corresponding to 1.0279152 kg over two hours instead of 1.21 kg. Preserve both printed and calculated values; the calculation is modeled atmospheric mass removal, not measured recovered liquid, and uptake/release equivalence and open losses are not established.

**Reproduce:** [record](aw_m03mj_ademola_modeled_vapor_arithmetic.json), [test](../scripts/aw_m03mj_ademola_modeled_vapor_arithmetic.test.mjs). `node --test scripts/aw_m03mj_ademola_modeled_vapor_arithmetic.test.mjs`.

**Handoff:** Machine performance and qualified crop delivery independent. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve R310 event/calendar, UTM time, batch energy, EC/quality, crop rank and group/geometry, all earlier holds. No station substitutes for AWG or crop clearance.
