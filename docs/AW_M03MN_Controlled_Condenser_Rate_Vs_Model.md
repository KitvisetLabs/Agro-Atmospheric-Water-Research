# AW-M03MN — controlled condenser rate vs model

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Zecheng Luo, Tao Li, Chunbo Zhou, Jie Wu, Jiwu Wu, Yijian He (2026), [Results in Engineering accepted preproof doi:10.1016/j.rineng.2026.112912 abstract](https://www.sciencedirect.com/science/article/pii/S2590123026039253/pdf). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Controlled lab rate 4.9g/h at condenser 17°C and exergy efficiency 47.2%. Conditional constant-rate extrapolation 117.6g/day is not measured output. Theoretical water +10.9% and exergy +7.3% are distinct from calibrated scenario +2.91g/h, +105% exergy; no summation with lab. External regeneration heat remains necessary, ambient thermal energy auxiliary condenser only; no wall-electric denominator or LCOW. Source CC BY-NC-ND4; cite only.

**Reproduce:** [record](aw_m03mn_controlled_condenser_rate_vs_model.json), [test](../scripts/aw_m03mn_controlled_condenser_rate_vs_model.test.mjs). `node --test scripts/aw_m03mn_controlled_condenser_rate_vs_model.test.mjs`.

**Handoff:** Machine performance and qualified crop delivery independent. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve R314 SENA mixed-water, Oliveira rate, Li denominator, Duarte cost, Mwea denominator, Madagascar soil/weed and all earlier holds. No station substitutes for AWG or crop clearance.
