# AW-M03BZ — ASLI continuous sorption reported hourly versus daily

Research owner: Kanutsanan Pongpanna. IN_PROGRESS. Wenwen Wang, Yang, Pan, Dai, Ruzhu Wang & Ge (2022), [primary publisher abstract/conclusion](https://doi.org/10.1016/j.enconman.2022.115745); numeric facts and original calculations; rights not established for redistribution.

Two bed ASLI system reports 8.3kg/day, .67kg/h, 90°C regeneration, thermal efficiency32.6%. Highlight separately reports .67 g water/g sorbent/h at31°C 66–93% RH, abstract uses kg/h; preserve denominator distinction. .67×24=16.08kg, 8.3/.67=12.388 equivalent hours, fraction0.516; not evidence of actual on/off hours. Do not infer sorbent mass by pairing mismatched metrics. Thermal efficiency not electrical SEC or LCOW. No accepted volume or lifetime evidence.

Paṭṭhāna-inspired conditional analysis separates conditions, outcomes and unknowns; does not substitute for physical evidence. Input docs/aw_m03bz_asli_continuous_denominator.json. Reproduce `node --test scripts/aw_m03bz_asli_continuous_denominator.test.mjs`. Next: retrieve per-cycle and full-day traces, actual sorbent mass, electricity/heat accounting and quality.
