# AW-M03Q — global continuous sorption model, conditional screening

Ying et al. (2025), [iScience 28, 112160](https://doi.org/10.1016/j.isci.2025.112160), [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11964679/), Results, Fig. 4–5, Limitations and STAR Methods. Enabling machine-model research, not a weather forecasting project. The model uses 2022 MERRA-2 grid (0.625°×0.5°), compares 12 materials and chooses three hydrogels for detailed analysis; small indoor validation is not a global field trial. Annual no-replacement assumption is not lifetime evidence.

## Screening ambiguity and exact negative controls

Results §geospatial water yield sets minimum seasonal SWY .08 g/g and RSD .5. One sentence disqualifies if both inequalities are adverse; another describes gray areas failing either requirement. Preserve potential wording discrepancy until the original implementation is verified. Four illustrative (minimum, RSD) cases (.10,.40), (.01,.40), (.10,.80), (.01,.80) produce 3 passed under conjunction-of-failures vs 1 under disjunction. The two discordant cases differ only one failure. These fixtures are not source grid cells; the study's exact computational gate is unknown here.

The abstract calls modeled shares 39.53% passive and 55.27% active districts; Results refer to land area/continent, and limitations explicitly distinguish lat/long maps from boundaries. If both shares refer to the same weighted universe (not established), overlap is bounded 0–39.53 percentage points and union 55.27–94.80%, not necessarily their sum. Different grid and district weights cannot be silently combined. Active modeled average minimum 0.3–1.4 MJ/kg converts to 0.0833–0.3889 kWh/kg as an energy equivalent, not measured electrical consumption or accepted local output. Model omits local economic conditions.

Method: [Paṭṭhāna §§27–31](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) motivates explicit conditions; truth-table disagreement is mathematical. Revise global suitability claim to a model-dependent indicator. Next inspect original code and area weights before reporting a verified global threshold, and measure local paid energy, usable water and longevity separately. No particular design/site selected.

[JSON](aw_m03q_global_sorption_screen.json); `node --test scripts/aw_m03q.test.mjs`.
