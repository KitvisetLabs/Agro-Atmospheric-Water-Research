# AW-M01LP — kobalima vapour droplet denominator

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Manek, Rini, Mulyani, Jayanimitta and Wibowo (2026), [JEPTEC 3(1), 116–122; DOI 10.31764/jeptec.v3i1.37853](https://journal.ummat.ac.id/index.php/jeptec/article/download/37853/15420#page=6). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Theoretical source p121 uses water vapour concentration, not measured liquid fog droplet content. Arithmetic reproduces 83.7216 L assuming density1kg/L, 3m², four hours and 5% capture; source rounds83.72. A hypothetical droplet-only concentration0.1g/m³ with the same assumptions gives0.432L, a sensitivity not a measurement. A passive mesh must encounter actual droplets; vapour availability cannot be treated as caught droplet mass. Obtain field fog content/catch data before estimation; source authors explicitly note theoretical calculations and call for tests. CC BY-SA 4.0 source marker retained; no table copied.

**Reproduce:** [record](aw_m01lp_kobalima_vapour_droplet_denominator.json), [test](../scripts/aw_m01lp_kobalima_vapour_droplet_denominator.test.mjs). `node --test scripts/aw_m01lp_kobalima_vapour_droplet_denominator.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve prior discrepancies, including R292 DLD, R293 Thai IoT, R294 runtime, R295 Red River/Toraja, R296 Ibadan/Bukidnon. No station substitutes for AWG or crop clearance.
