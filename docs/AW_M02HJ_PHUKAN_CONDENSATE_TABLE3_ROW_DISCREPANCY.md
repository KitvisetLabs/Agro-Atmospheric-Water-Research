# AW-M02HJ — PHUKAN CONDENSATE TABLE3 ROW DISCREPANCY

Research-owner: Kanutsanan Pongpanna | 2026-12-31 UTC / 2027-01-01 ICT | Source scope, not local validation.

**Research partition:** original_machine. Independent artifact, not double counted.

**Primary evidence:** Bashab Jyoti Phukan, [IARJSET 2023 10(9) p32 Table3 doi:10.17148/IARJSET.2023.10905](https://iarjset.com/wp-content/uploads/2023/09/IARJSET.2023.10905.pdf#page=5). CC BY4.0 source; factual derived calculations only.

Source PDF screenshot p32 verifies 12 numerical hourly rows per column, two starting dashes not zero measurements. Under one-hour equal intervals row sums20/26.6/27.5/31.3L differ from printed20/25.5/25.7/31.4 by0/1.1/1.8/−.1L. Row-based measured gain37.5% vs reported-total gain28.5%; day scope also inconsistent, text June 2021 vs caption August. Printed avg values retained separately, not corrected silently. No equivalent cooling load or wall energy, actual gain under matched operation remains unqualified. Next: request timestamp and measurements before accepting denominator.

**Reproduce:** [machine-readable record](aw_m02hj_phukan_condensate_table3_row_discrepancy.json), [test](../scripts/aw_m02hj_phukan_condensate_table3_row_discrepancy.test.mjs). `node --test scripts/aw_m02hj_phukan_condensate_table3_row_discrepancy.test.mjs`.

**Handoff:** [all-16](OWNER_ALL16_SCALABLE_RESEARCH_DIRECTIVE_2026-12-31.md), [machine-first](OWNER_SCOPE_MACHINE_FIRST.md), [Pangola/rice every cycle](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md), [supplement marginal service](AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md). Apply conditioned reasoning as methodological discipline, not causal proof. Actual local delivery, qualified water, potable clearance and LCOW remain unknown.
