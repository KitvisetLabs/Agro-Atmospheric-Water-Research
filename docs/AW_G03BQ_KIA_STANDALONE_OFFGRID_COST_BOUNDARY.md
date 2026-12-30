# AW-G03BQ: Standalone measured power and projected off-grid system boundary
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Seyedmahmood Kia, Ali Jahangiri & Mohammad Ameri (2026), [primary source](https://doi.org/10.1016/j.rineng.2026.110960). Primary publisher open-access full text https://www.sciencedirect.com/science/article/pii/S2590123026019924; Creative Commons label, exact subtype unverified; factual paraphrases and arithmetic.

§4.5 standalone power explicitly excludes laboratory AHU, includes TEC and fan; Table5 projected off-grid adds controller1.5W and cable.5W to nominal50W, total52W. At same hypothetical peak 19mL/h, conditional SEC rises from2.663 to2.737kWh/L (not measured deployment or lifetime). Lab conditioning not necessarily on-field overhead; storage, quality, maintenance and actual paid cost absent.

## Method and handoff
[JSON](aw_g03bq_kia_standalone_offgrid_cost_boundary.json); run `node --test scripts/aw_g03bq_kia_standalone_offgrid_cost_boundary.test.mjs`. Arithmetic and controls are original; not local observation. Abhidhamma conditional distinctions methodological only. Actual accepted water unknown.

Next: Independent matched field volume, wall/battery input, lifecycle paid costs and accepted water; no installation advice.
