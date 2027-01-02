# AW-G03QY — bangladesh rice water denominator reconciliation

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** M. Maniruzzaman and J. C. Biswas (2013), Bangladesh Rice Journal 17(1&2), 64–74, Table 4 p71, [Bangladesh Rice Journal publisher primary field experiments](https://www.banglajol.info/index.php/BRJ/article/view/20902/14373). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

The Bangladesh 2002/03–2003/04 Table 4 gives AWD vs farmer practice water amounts 742 vs 1017 mm (27.04% difference) and 780 vs 1032 mm (24.42%). Conditional depth differences are 440,000 and 403,200 L/rai. Author prose instead reports 33–35% less water in that experiment, and footnote reports differing seasonal rainfall. The table's water amount may include rain; without paired season-specific irrigation meters do not recompute a matched irrigation-only percentage by subtracting arbitrary rain averages. Prior experiment 1's 31/39% is separate; fertilizer and farmer management also differ. Hold local crop baseline and field delivery.

**Reproduce:** [record](aw_g03qy_bangladesh_rice_water_denominator_reconciliation.json), [test](../scripts/aw_g03qy_bangladesh_rice_water_denominator_reconciliation.test.mjs). `node --test scripts/aw_g03qy_bangladesh_rice_water_denominator_reconciliation.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical holds including R297–R302. No station substitutes for AWG or crop clearance.
