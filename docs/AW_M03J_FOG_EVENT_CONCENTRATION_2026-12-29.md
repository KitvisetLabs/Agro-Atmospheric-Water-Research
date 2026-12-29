# AW-M03J — concentrated source output does not fix delivery reliability

L1/L6/L8, AW-M03/AW-G03. [Carvajal, Mora-Carreño, Sandoval and Espinoza, J. Arid Environments 198,104679 (2022)](https://doi.org/10.1016/j.jaridenv.2021.104679), publisher abstract, source bibliography via [FAO AGRIS](https://agris.fao.org/search/en/providers/122535/records/65dff31a0f3e94b9e5ddf1db). Four 1 m² standard collectors in La Chimba, Aug 2019–Feb 2020; source reported period means between 0.16±0.02 and 0.37±0.05 L/m²/day, generally below 0.09 in summer. Raw day sequence not acquired, sampling context not Thailand.

The original study reports over half of water collected on under 8% of days. If p is the fraction of high-output days and q their water share, the high subset has mean q/p times the overall mean, strictly >6.25. Remaining days have mean (1-q)/(1-p); the high subset/other subset mean ratio is >11.5 if the remaining share is positive; if zero, the ratio is undefined, not an observed finite value. This is a mathematical bound conditional on the source statement, not a recovered source distribution or certainty on a specific individual collector. No field data reconstructed.

## Original chronology falsification

Two deliberately artificial 28-day series contain exactly the same two 14-unit events and 26 zeros. Event days are 7.14% of days, with all water in those events, gross average exactly 1/day. A toy 7-unit storage ceiling, zero initial stock and demand 1/day, add-and-cap before delivering, no losses except overflow. Consecutive events on days 1–2 deliver 8 total units; spaced events on days 1 and 15 deliver 14. Both meet source-style concentration inequality but differ in supply service by 75%. This does not size a real tank, predict actual demand or suggest field construction. It disproves deriving delivery reliability from a gross mean and event share alone. Real unusable water, start/end inventories and losses would change results.

## Method and next step

[Paṭṭhāna 1.1 §§27.1,34.1](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) informs conditional analysis only: split aggregate vs event timing, construct counterexamples under invariant totals, narrow decision to chronological paired use-quality and demand. Next independently acquire time-ordered measured actual gross/usable water, matched field demand, observed failures, cost and quality. Explicitly include source periods without collection rather than imputing unknown days. No actual local reservoir size, usable water or LCOW asserted.

[Structured facts and invented fixtures](aw_m03j_fog_concentration.json); run `node --test scripts/aw_m03_fog_concentration.test.mjs`.
