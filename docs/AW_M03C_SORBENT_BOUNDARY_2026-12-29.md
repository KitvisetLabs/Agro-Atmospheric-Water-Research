# AW-M03C — low-cost sorbents, cost-basis and solar-area screens (2026-12-29)

Input `d410ae275e7be21ec024f5de5f8552543b8d8a08`; AW-M01 & AW-M03, **published device/material results and hypothetical material-only amortization**. Owner machine-first goal is least lifetime THB per actual usable L delivered for farmers. [Prior device/farm demand](AW_G03A_FARMER_DEMAND_2026-12-29.md), [LCOW](AW_M02A_LCOW_MODEL_2026-12-29.md). Published material cost, gross collected water, uptake capacity, solar footprint and usable water cost are different metrics. No direct current price or practical build claim.

## Four new primary sources (all accessed 2026-12-29)
| ID | Study (direct link, source version) | Reported boundary and independent check |
|---|---|---|
| E019 | Fangfang Deng, Chenxi Wang, Chengjie Xiang, Ruzhu Wang (2021), [bioinspired loofah/CaCl₂ ILCA](https://doi.org/10.1016/j.nanoen.2021.106642), Nano Energy 90 106642 | Reported $1.01/kg adsorbent; $0.84/kg water **material cost** estimate; 2.8 g collected from 4.96 g material over 5 h at 23°C/50% RH. Actual single-test mass ratio 0.5645 kg collected/kg material; source-estimated material-only cost basis must not be confused with total lifecycle. |
| E020 | Vincenzo Gentile, Michael Bozlar, Forrest Meggers, Marco Simonetti (2022), [silica-gel/low-grade heat experiment](https://doi.org/10.1016/j.energy.2022.124295), Energy 254 124295 final paper | Replicated dry conditions dew point 2–8°C, ambient 20–35°C, reported 1.5–3.3 L per m² solar field/day, thermal input 1–3 kWh/condensed L, maximum regeneration 57°C. Thermal input not electricity, no verified net usable liters. |
| E021 | Veeresh Ayyagari, Yunho Hwang, Jungho Kim (2021), [potassium formate device](https://doi.org/10.1016/j.energy.2020.119726), Energy 221 119726 | Reported prototype 1.9 L/m² solar area/day and uptake 0.34/0.29 kg water per kg salt at 25°C, RH79/65%. Salt uptake is not released usable water, solar area not bed/farm area. No safety certification or device recipe. |
| E022 | Anshu Agrawal, Amit Kumar (2024), [jute/CaCl₂ experiment](https://doi.org/10.1080/15567036.2024.2381632), corrected Energy Sources Part A article | 5.85 gross L/day from 12 kg composite and 4.86 m² collector; derived 0.4875 L/kg composite/day and 1.204 L/m² solar collector/day. $0.086/L is paper estimate, unknown matching use, current costs or full boundary; no real LCOW. |

Publication reuse grants not confirmed; no article figures, tables, code/data or text copied, only citation + bounded facts/own arithmetic. Do not treat open access as open-source engineering or copy materials without rights.

## Inverse material cost boundary — one source test, invented reuse scenarios
From Deng et al. [source](https://doi.org/10.1016/j.nanoen.2021.106642), historical material cost $1.01/kg material, collected ratio 2.8/4.96≈0.5645 kg/ kg in one test. If (hypothetically) repeated identically, cost of that material per hypothetical usable kg = 1.01/(0.564516 × completed cycle count × usable fraction). This deliberately excludes device, energy, labor, maintenance, finance, storage, disposal; constant material performance, quality, recovery fraction and reuse lifetime **not established**. Single-cycle hypothetical collected-only cost ≈$1.789/kg at fraction 1. Source $0.84/kg-water material estimate is not the same boundary; roughly 1.01/1.2=$0.842 for advertised upper uptake, but authors' exact cost construction not verified; preserve discrepancy as denominator question, not accusation. No conversion to liter or current Thai currency.

| hypothetical completed cycles | 50% usable fraction | 80% | 100% |
|---:|---:|---:|---:|
|1|3.5783|2.2364|1.7891 |
|10|0.3578|0.2236|0.1789 |
|100|0.0358|0.0224|0.0179 |

All arbitrary hypothetical values; no claim that a given sorbent works 10 or 100 cycles or achieves water quality.

## Lane implications and next
L1 and L3 passive fog/dew no sorbent energy comparison without matched gross/net; see [AW-M01E](AW_M01E_PASSIVE_DEW_2026-12-29.md); L2 four source cases and explicit uptake/release/cycle differences; L4 distinguish thermal and electric inputs; L5 natural supports do not guarantee safe leaching, measure durability and material compatibility; L6 solar field/bed/footprint and auxiliary heat/energy costs need independent boundaries; L7 falsify assumption that material cost alone establishes system economy; L8 actual treatment and delivered usable water unknown. Paṭṭhāna [condition examples](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) `29.1–30.1,31.1,34.1` inspire examining dependencies (source edition in [AW-M04A](AW_M04A_ABHIDHAMMA_EVIDENCE_GATE_2026-12-29.md)); **doctrine cannot establish chemical, thermal or economic performance**. Actual scientific evidence, safety inspection, current quotes and useful irrigation output independent.

## Reproduction
`node --test scripts/aw_m03_material_cost.test.mjs`. [Original model](../scripts/aw_m03_material_cost.mjs), [structured source/derived/hypothetical records](../models/aw_m03_material_cost_synthetic.json). 10 independent in-memory checks, 11 stored Node tests including recomputation of 9 scenarios. Next: verified cycle-life/retention under measured conditions, compatibility/leaching and point-of-use quality, full system budget and matching solar area, low-temperature energy only after safety review. No construction, pressure, chemical or mains experiment, no purchases or actual water-use claim.
