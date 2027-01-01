# AW-M03JF — SORPTION CORRECTION UNIT AUDIT

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Tingxian Li, Taisen Yan, Pengfei Wang, Jiaxing Xu, Xiangyan Huo, Zhaoyuan Bai, Wen Shi, Guihua Yu and Ruzhu Wang, [Nature Water author correction, DOI 10.1038/s44221-023-00150-0](https://crossmark.crossref.org/dialog/?doi=10.1038%2Fs44221-023-00150-0). Citation and independent dimensional arithmetic only.

Publisher correction dated July 6 2026 states Extended Data Fig6 time unit h must be min, source-data Fig4 humidity ratio g water/g sorbent must be g water/kg air; Fig9 inlet/outlet labels reversed and supplementary S23/S24 humidity-ratio units corrected. One displayed numeric time unit would represent 3600 vs 60 seconds, conditional factor60. This is a dimensional control, not an actual series duration; humidity ratio denominator change is not a scalar conversion without air and sorbent masses. Next obtain corrected source-data revision hashes.

**Reproduce:** [record](aw_m03jf_sorption_correction_unit_audit.json), [test](../scripts/aw_m03jf_sorption_correction_unit_audit.test.mjs). `node --test scripts/aw_m03jf_sorption_correction_unit_audit.test.mjs`.

**Handoff:** [all-16](OWNER_ALL16_SCALABLE_RESEARCH_DIRECTIVE_2026-12-31.md), [ethical dignity](OWNER_PARAMI_NONCOERCION_DIGNITY_2027-01-01.md), [ethical autonomy](OWNER_PARAMI_BREATH_RESTRAINT_AUTONOMY_2027-01-01.md), [ethical non-harm](OWNER_PARAMI_RESTRAINT_PEACE_2027-01-01.md), [machine-first](OWNER_SCOPE_MACHINE_FIRST.md), [Pangola/rice every cycle](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md), [marginal service](AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md). No actual qualified water, potability, delivery or LCOW.
