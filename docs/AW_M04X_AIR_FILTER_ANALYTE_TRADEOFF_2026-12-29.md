# AW-M04X — Air-filter analyte-specific performance and residual hold

**Workstream:** AW-M04 L4/L8, G-05, KitvisetLabs IN_PROGRESS. A.J. Barney (2024), [Effect of Air Filtration on Water Quality During Atmospheric Water Harvest in the Southwest United States](https://digitalrepository.unm.edu/ce_etds/338/), University of New Mexico master's thesis repository abstract 15 July 2024, accessed 2026-12-29. [PDF endpoint](https://digitalrepository.unm.edu/cgi/viewcontent.cgi?article=1364&context=ce_etds) inaccessible; reuse grant unverified; facts only.

Source describes simultaneous collection with three identical dehumidifiers, no filter/MERV8/MERV12, March 31–May 18 2024. Reported average reductions of turbidity, Al and Mn are 15.1%, 20.6%, 25.9% with MERV8, and 37.7%, 9.5%, 41% with MERV12. MERV12 also reports 50.2% Fe reduction; MERV8 Fe value not in abstract. Higher grade did not dominate all analytes; residual turbidity, TOC and ammonia remained near or above guidance in source. Identical listed Al and Mn concentration ranges may be metadata error: hold rather than duplicate as confirmed.

## Independent scenario

For arbitrary identical hypothetical baselines 5 NTU and 100 µg/L Al and Mn, applying the reported average concentration reductions gives MERV8 4.245 NTU, Al 79.4, Mn 74.1; MERV12 3.115 NTU, Al 90.5, Mn 59.0. These are not actual paired sample values or local water standards. Lower is not universal pass; average percent does not establish individual samples or mass removal when output volume changes. No filter power loss, incremental electricity, replacement, biological safety or actual treated-water yield supplied here.

## Handoff

[Machine record](aw_m04x_air_filter_analyte_tradeoff.json); `node --test scripts/aw_m04x_air_filter_analyte_tradeoff.test.mjs`. Same evidence-role method as [R02 water-site group](https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/b18c2a99bfc42c6c5e5e06304de4d1bc46ef13d4/research/integration/CROSS_PROJECT_INTEGRATION_R02.md) and KC source gates; water quality remains location and use-specific. Conditional decomposition-inspired separation of contaminant, water volume, filter grade, energy and uncertainty. Next obtain exact thesis data and paired water amount/quality by configuration with actual energy and storage, independent results and appropriate end-use review. Do not recommend a filtration train or authorize drinking/crop irrigation.
