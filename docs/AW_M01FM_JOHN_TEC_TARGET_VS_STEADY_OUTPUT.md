# AW-M01FM — JOHN TEC TARGET VS STEADY OUTPUT

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source scope, not local validation.

**Primary evidence:** Joel John, Hamza Ramzan Zafar, Jobin Francis, Alan James, Manoj G. Tharian, James Mathew, [Materials Today: Proceedings 56(5)2563–2567 (2022), DOI 10.1016/j.matpr.2021.09.149, publisher primary abstract and results snippets](https://www.sciencedirect.com/science/article/pii/S2214785321059460). Exact redistribution license unverified; facts and original calculations only.

TEC AWG design target 2L/12h at assumed30°C/80% RH; reported prototype first drop at around11min and steady collection about4mL every10min after30min. Conditional steady 24mL/h versus design target166.667mL/h, 14.4% of target rate. Extrapolating steady rate through12h gives288mL, not measured cumulative, particularly with start-up. If illustrative 30min zero yield then 276mL, not actual because drops observed earlier. Module current2A vs nameplate6A; replacement about4A, no matched whole-wall voltage/energy. Local field harvest no claim.

**Reproduce:** [machine-readable record](aw_m01fm_john_tec_target_vs_steady_output.json), [test](../scripts/aw_m01fm_john_tec_target_vs_steady_output.test.mjs). `node --test scripts/aw_m01fm_john_tec_target_vs_steady_output.test.mjs`.

**Handoff:** [machine-first](OWNER_SCOPE_MACHINE_FIRST.md), [Pangola/rice every cycle](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md), [supplement marginal service](AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md). Apply conditioned reasoning as methodological discipline, not causal proof. Actual local delivery, qualified water, potable clearance and LCOW remain unknown.
