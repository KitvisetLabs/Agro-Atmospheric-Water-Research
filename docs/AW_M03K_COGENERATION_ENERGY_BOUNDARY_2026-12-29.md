# AW-M03K — solar cogeneration and source yield conflict

L2/L4/L6/L7, AW-M02 & AW-M03. [Firuzjaei, Jahanian, Rahimi-Esboo 2025](https://doi.org/10.1016/j.applthermaleng.2025.127744), publisher abstract and introduction, subscale study in Babolsar. Full paper gated; no measurements beyond accessible article fields. Energy prices in the following calculation are invented, not a real tariff.

Source reports comparison of two air circulation modes in a solar thermal silica gel device: 170 vs 240 cc/day, SMP 12% vs 17%, peak rate 23 vs 77 cc/h. Independent arithmetic gives 41.18% larger daily volume, 41.67% larger SMP, and 3.348× peak flow. The abstract also states a 34% volume improvement; this does not reproduce from its rounded daily totals; separate scenario/denominator might explain but cannot be resolved here. Record both values rather than forcing consistency. No claim about year-round site performance or actual local machine.

Source reported energy intensities 0.65 and 0.12 Wh/cc = 0.65 and 0.12 kWh/L numerically. That metric falls 81.54%; multiplying by the paired daily totals would imply 110.5 and 28.8 Wh/day within that same metric's scope **if** values are matched daily totals. The source has solar heating and PV-powered circulation; abstract does not establish the inclusion of all heat, auxiliary loads, upstream generation, quality treatment or allocation of shared cogeneration equipment. These figures cannot be described as total energy or compared to a full electricity+thermal metric. Avoid physical or financial extrapolation.

## Original omitted-input sensitivity

Treat the two reported intensities solely as an assumed electrical metric in a hypothetical example; assume 1 unspecified accounting unit/kWh and equal other costs. The lower-intensity mode saves 0.53 units per gross litre, but adding 0.60 units/L of omitted allocated inputs to that mode (and zero to comparator) yields 0.72 vs 0.65 units/L, reversing the ranking. The threshold is an analytical test, not an estimate of actual heat prices or shared service value. Actual total per usable litre is null; do not assign zero to missing cost. No power generation or physical modifications are recommended.

## Abhidhamma as method and continuation

[Paṭṭhāna 1.1 §§27.1,34.1](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) prompts conditional decomposition and willingness to revise: compare metric scope, examine arithmetic conflict, test missing-input reversal. It is not empirical energy evidence. Next get paired original energy/water time series, separate collector heat, electricity, and shared benefit/cost allocation with actual use and quality; no LCOW winner without all comparable conditions.

[Selected facts and synthetic control](aw_m03k_cogeneration.json); run `node --test scripts/aw_m03_cogeneration.test.mjs`.
