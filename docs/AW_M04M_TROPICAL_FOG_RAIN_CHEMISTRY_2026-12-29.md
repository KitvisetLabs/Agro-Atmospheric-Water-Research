# AW-M04M — tropical fog vs rain sample quality boundaries

Beiderwieden, Wrzesinsky & Klemm (2005), [HESS 9,185–191](https://doi.org/10.5194/hess-9-185-2005), pp.186–189, Tables 2–6. CC BY-NC-SA 2.5. Ecuador mountain field site, November 2003–February 2004, not Thailand field or machine validation.

59 fog samples collected, 3 removed after extended dry periods (5.08%), leaving 56; 48 continental and 8 Pacific classed by model. The source reports high ion values among excluded samples attributed to dry deposition, so the retained analysis cannot be generalized to dry-period return events. Fog daily and rain weekly sampling, 11 rain samples, 6 blanks. Wind-blown rain could enter fog collector; unquantified. No air flow/LWC measurement for collection efficiency. 

Median conductivity 23 vs 6 µS/cm (3.833×); pH median 4.58 vs 5.26, equivalent hydrogen activity ratio 10^(0.68)≈4.79, not linear pH ratio. Fog ammonium median 30.6 µeq/L, rain <0.4: ratio >76.5 if denominator strictly positive, undefined if zero, not direct estimate. Phosphate is an adverse exception in concentration direction: fog <2.2 vs rain 2.4 µeq/L. The continental/Pacific composition differences were not statistically significant under reported test. Censored values are not observations of zero.

Concentration is not delivered contaminant mass: ratio of concentration 4 and source volume 0.1 or 1 yield mass ratios 0.4 and 4 (synthetic independent examples). Actual matched source mass and local quality remain unknown, no use clearance.

Method [Paṭṭhāna §§27–31](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json): examine conditions, dry deposition, collection interval and censoring; empirical adverse evidence blocks unconditional clean water claim. Next separate rain and fog, preserve excluded first-return samples and document actual water volumes/analyte methods. See [AW-M04L](AW_M04L_TREATED_INDUSTRIAL_IRRIGATION_2026-12-29.md), distinct treated study, no pooling.

[JSON](aw_m04m_tropical_fog_rain.json); `node --test scripts/aw_m04m.test.mjs`.
