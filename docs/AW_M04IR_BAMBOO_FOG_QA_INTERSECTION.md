# AW-M04IR — BAMBOO FOG QA INTERSECTION

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Otto Klemm, Wei-Ti Tseng, Chia-Ching Lin, Kerstin I. Klemm and Neng-Huei Lin, [Atmosphere 6(11):1785–1800 (2015), §3 data QA](https://doi.org/10.3390/atmos6111785). Open access; citation and independent arithmetic only.

293 fog samples, 233 pass ion-balance DQO,258 conductivity DQO,203 both. Set arithmetic gives30 ion-only,55 conductivity-only,5 neither; 90/293≈30.72% fail at least one, consistent with printed31%. No independent multiplication: shared sample IDs. DQOs concern measurement completeness not human safety; no actual local tank assay. Next enforce two QC controls before interpreting composition.

**Reproduce:** [record](aw_m04ir_bamboo_fog_qa_intersection.json), [test](../scripts/aw_m04ir_bamboo_fog_qa_intersection.test.mjs). `node --test scripts/aw_m04ir_bamboo_fog_qa_intersection.test.mjs`.

**Handoff:** [all-16](OWNER_ALL16_SCALABLE_RESEARCH_DIRECTIVE_2026-12-31.md), [ethical dignity](OWNER_PARAMI_NONCOERCION_DIGNITY_2027-01-01.md), [ethical autonomy](OWNER_PARAMI_BREATH_RESTRAINT_AUTONOMY_2027-01-01.md), [ethical non-harm](OWNER_PARAMI_RESTRAINT_PEACE_2027-01-01.md), [machine-first](OWNER_SCOPE_MACHINE_FIRST.md), [Pangola/rice every cycle](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md), [marginal service](AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md). No actual qualified water, potability, delivery or LCOW.
