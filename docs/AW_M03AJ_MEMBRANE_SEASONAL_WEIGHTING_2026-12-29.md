# AW-M03AJ — Modeled membrane seasonal cost; aggregation control

**Workstream:** KitvisetLabs AW-M03 L2/L4/L6 and G-04, IN_PROGRESS. Marina Micari, Xuekui Duan, Kumar Varoon Agrawal (2023), [Atmospheric water harvesting in semi-arid regions by membranes: A techno-economic assessment](https://doi.org/10.1016/j.memsci.2023.121437), Journal of Membrane Science 672, 121437, §2 economic model, §3.1, §3.4 Figure 7 and conclusion. [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/); accessed 2026-12-29. Factual values and original scenario only; no redistribution of adapted source content.

## Model, not measurement

Reported simulated N'Djamena yearly range 0.8–3% inlet water mole fraction, 2–20 m³/day liquid, USD 0.033–0.325/L monthly cost. The extremes differ 9.85×. Six months are modeled below $0.05/L. Membrane area 2,800 m², assumed replacement every five years, 2019 PV $0.068/kWh, fixed operating cost 7% of equipment+indirect cost. None is a Thai farm observation, actual installed quote, membrane life trial or fit-for-use measurement. Water mole fraction is not RH. Permeate vapor purity is not liquid potability.

## Test: aggregation changes answer

Pair the reported marginal output/cost extremes hypothetically, equal days of 2,000 L at $0.325/L and 20,000 L at $0.033/L. This deliberately does not reconstruct source monthly values. Total spending $1,310 for 22,000 L means $0.05955/L rather than arithmetic mean $0.179/L. If only 80% passes the end-use gate at unchanged cost, cost rises to $0.07443 per usable L. Unknown usable fraction must hold admission, not be filled with 100%. Actual annual LCOW needs monthly joint quantity/cost, actual asset availability, storage, field life, treatment and discount assumptions. The model source uses annualized capex and OPEX, so do not separately add the same membrane allowance twice.

## Handoff

Machine [record](aw_m03aj_membrane_seasonal_weighting.json), `node --test scripts/aw_m03aj_membrane_seasonal_weighting.test.mjs`. Compare source's own [Figure 7](https://doi.org/10.1016/j.memsci.2023.121437) after extracting actual monthly pairs from authorized data; the paper offers supporting data on request, not an open dataset. [R01 integration water-cost and water-site](https://github.com/KitvisetLabs/Love-Money-AI-GPTs/blob/4993d27ce8cc7bf72de7588daff79083079498c1/research/integration/CROSS_PROJECT_INTEGRATION_R01.md) transfers denominator discipline to Pangola/KC, not modeled foreign rates or supply. Paṭṭhāna-inspired decomposition: fixed and variable cost, actual recoverable output, seasonal coverage, quality, failures separately. Keep alternate baseline; no procurement, design specification or safety certification.
