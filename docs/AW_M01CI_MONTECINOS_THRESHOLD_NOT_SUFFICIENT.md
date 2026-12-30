# AW-M01CI: Natural fog threshold conditions do not ensure gutter water
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Sonia Montecinos, Danilo Carvajal, Pilar Cereceda & Miguel Concha (2018), [primary source](https://doi.org/10.1016/j.atmosres.2018.04.004). Primary Table1 p166 https://www.fogquest.org/wp-content/uploads/2022/08/c-Montecinos-et-al-Fog-collection-effic_AR-2018.pdf#page=4; rights unverified, selected facts and independent comparison.

Table1 events16,21,22 lasted50/60/110min, mean DPD .16/.13/.16°C and LWC .069/.061/.095g/m³; all within the reported nonzero-screen limits yet zero gutter output. Thus threshold pass is not sufficient, even beyond30min, and never validates site output. Prior wetness, event integration and capture loss remain relevant; no forecast station work.

## Method and handoff
Source register [JSON](aw_m01ci_montecinos_threshold_not_sufficient.json); run `node --test scripts/aw_m01ci_montecinos_threshold_not_sufficient.test.mjs`. Calculations and adverse controls are original, not local observations. Abhidhamma condition-specific method separates input, condition, inference and unknown, not scientific proof. No actual accepted water or approval.

Next: Obtain paired event collection and storage/droplet context, not extrapolate to new site.
