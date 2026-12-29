# AW-M04AC — Condensate quality proxy false-pass stress

Research owner Kanutsanan Pongpanna. AW-M04; extension of the earlier Merlet reference through selected factual statistics, no reproduced table or dataset. Thomas Merlet et al., [2026 stress-test primary source](https://doi.org/10.1016/j.hazadv.2026.101521), Tables 1–2 and sections 3.2–3.3, accessed 2026-12-29. Publisher [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/); cite only, no derivative publication, images, or code reused.

In this extreme exhaust study of untreated active-condensation AWG water, the pooled stress maximum conductivity is only 12.36% of the drinking-water conductivity comparator quoted in Table 2. Yet the highest observed pH in the stressed set is 1.4 units below the source's lower comparator. Conductivity N=9 and pH N=12, no individual sample join recovered; do not invent paired labels. Even without a pairing this evidence rules out promoting low conductivity into comprehensive water suitability. This is a source-referenced comparison, not an independent current regulatory determination.

From the selected metal statistics in Merlet et al. [Tables 1–2](https://doi.org/10.1016/j.hazadv.2026.101521), stress/background median ratios are about 35.83 for copper and 9.15 for aluminium. Ratios of maxima to the cited comparators are 10 and 55 respectively (the prose describes aluminium as up to about 50-fold). Group medians are not paired observations or causal enrichment factors. The study also reports aluminium exceedance in half of background samples, so a background label alone does not certify suitability.

Difference of reported group median pH corresponds to a hydrogen activity ratio around 794 under the pH definition; not an acid mass, dose, or leaching mass balance. The authors flag possible detergent contribution and analytical blank for ammonium, and some background species had very small N. Do not treat pooled stress samples as representative local farm water, nor imply a particular treatment meets a standard.

## Reproduce / handoff

Record `aw_m04ac_condensate_quality_proxy.json`; run `node --test scripts/check-aw-m04ac-condensate-quality-proxy.mjs`. Record derived statistics and nulls, not sample data. Future field protocol needs paired input-air, condensate chemistry/microbial data, intended use, volume and independent treatment/quality verification. Only accepted water enters economic denominator. No drinking, irrigation, construction use approval, or LCOW inferred. This also bounds the earlier TEC source's TDS-only statement (AW-M01AN).
