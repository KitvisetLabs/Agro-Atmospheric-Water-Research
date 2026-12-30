# AW-M03CO: Hydrogel abstract lithium retention and detailed assay differ
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Tae Hui Park, In Beom Heo, Jin Man Kim et al. (2026), [primary source](https://doi.org/10.1016/j.polymertesting.2026.109367). Primary CC BY4.0 PDF https://www.sciencedirect.com/science/article/pii/S0142941826002849/pdf, source measurements and independent arithmetic only. Abstract p1, §3.4 p8 and TableS6 cited.

Abstract assigns98.8% initial Li retention; body §3.4 gives98.8% uptake,96.7% release ratio,97.5% Li and100.3% Ti. 1.3pp discrepancy in stated lithium retention; cannot silently substitute the abstract value for measured solid assay. Preserve both pending TableS6/raw analytical scope. Twenty lab cycles do not prove service life. Prior AW-M02AN and AW-M04AB correctly separated detailed endpoints.

## Method and handoff
Source register [JSON](aw_m03co_park_retention_label_discrepancy.json); run `node --test scripts/aw_m03co_park_retention_label_discrepancy.test.mjs`. Calculations and adverse controls are original, not local observations. Abhidhamma condition-specific method separates input, condition, inference and unknown, not scientific proof. No actual accepted water or approval.

Next: Retrieve source supplement and raw assay denominator; no lifetime extrapolation.
