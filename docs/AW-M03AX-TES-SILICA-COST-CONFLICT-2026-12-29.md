# AW-M03AX — Thermal-storage silica gel cost conflict and comparator guard

Research owner Kanutsanan Pongpanna. AW-M03 solar thermal storage/economics. Agrawal and Kumar, [2023 primary research](https://doi.org/10.1016/j.est.2023.109008), publisher highlights, abstract and snippets accessed 29 Dec 2026; no full access or verified redistribution terms. Factual reference only.

Source uses 4.86 m² collector; silica-gel maximum 3.75 L/day until 20:00, molecular sieve 3.41 L/day. Derived collector-area rates .7716 and .7016 L/m²/day, not aperture equivalence to other collector or annual mean. Water harvesting coefficients .76/.64 are source metrics, not independently verified accepted quality. The abstract says silica water cost $0.13/L; the highlight says $0.15/L for the same stated 3.75 L/day. Molecular sieve abstract cost $0.15/L. Difference two cents; nearest-cent rounding intervals [.125,.135] and [.145,.155] disjoint under ordinary rounding. Preserve both, no actual market price.

If cost is per gross liter, equal other costs and sieve acceptance1, silica remains cheaper only if silica relative acceptance exceeds .13/.15≈.86667 using abstract. Under highlight, threshold1 (no strict benefit at equal acceptance). At .9 silica cost is below sieve via abstract but above via highlight. This is synthetic sensitivity, not measured acceptance or actual comparison. The same authors' [2025 PCM work](https://doi.org/10.1016/j.solmat.2024.113343) AW-M03AU uses changed combinations; not independent replicated same-sorbent economics or directly comparable. Source domestic-safety claims need analyte-specific data.

## Handoff

`aw_m03ax_tes_silica_cost_conflict.json`; `node --test scripts/check-aw-m03ax-tes-silica-cost-conflict.mjs`. Obtain full cost assumptions, same denominator, duty and labor, replacement, water quality and matched characterization. Do not silently pick lower cost. Actual local LCOW and accepted output null.
