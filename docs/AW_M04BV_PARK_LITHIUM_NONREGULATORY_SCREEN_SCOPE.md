# AW-M04BV: Analyte values and nonregulatory lithium screening references
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026); US EPA; USGS, [primary source](https://doi.org/10.1016/j.polymertesting.2026.109367). Primary CC BY4.0 PDF https://www.sciencedirect.com/science/article/pii/S0142941826002849/pdf, source measurements and independent arithmetic only. §3.4 TableS9 cited; [EPA UCMR5 lithium fact sheet](https://www.epa.gov/system/files/documents/2023-11/ucmr5-technical-fact-sheet-lithium-in-drinking-water.pdf#page=2), [USGS](https://www.usgs.gov/news/lithium-us-groundwater).

Source reports0.242→0.137mg/L =242→137µg/L before/after20 cycles. EPA10µg/L HRL and USGS water-only60µg/L comparison are nonregulatory screens with different exposure assumptions; ratios24.2/13.7 and4.03/2.28. Neither enforces a regulatory MCL or determines safety; no microbial, exposure or actual leached mass conclusion. This follows AW-M04AB and AW-M04BS with specific independent screening references.

## Method and handoff
Source register [JSON](aw_m04bv_park_lithium_nonregulatory_screen_scope.json); run `node --test scripts/aw_m04bv_park_lithium_nonregulatory_screen_scope.test.mjs`. Calculations and adverse controls are original, not local observations. Abhidhamma condition-specific method separates input, condition, inference and unknown, not scientific proof. No actual accepted water or approval.

Next: Qualified intended-use risk assessment and paired water sample volumes; no potable recommendation.
