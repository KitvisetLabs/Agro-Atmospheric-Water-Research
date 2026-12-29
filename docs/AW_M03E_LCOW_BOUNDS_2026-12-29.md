# AW-M03E — conservative interval LCOW screening and 28 all-lane pair interfaces (2026-12-29)

Input main `373db6ad2d65a4d6c29e8ce1bc22ae26f2de439c`. Owner goal: minimum lifetime THB/L of usable agricultural water, not abstract yield; [owner scope](OWNER_SCOPE_MACHINE_FIRST.md). Original [AW-M02A discounted LCOW](AW_M02A_LCOW_MODEL_2026-12-29.md), based on full cost/usable delivery boundary, not the same as source partial energy and [material-only cost](AW_M03C_SORBENT_BOUNDARY_2026-12-29.md). This packet is **MODEL_ONLY synthetic range arithmetic**, not actual estimates or rank.

## Why ranges and a fail-closed comparator
At matched horizon/discount/reference conditions and positive discounted usable liters, suppose independently defensible enclosing ranges for discounted lifecycle cost C=[Clo,Chi] and usable water W=[Wlo,Whi]. Ratio must fall within [Clo/Whi,Chi/Wlo], since cost nonnegative and water positive. No probability distribution or claim that extreme endpoints can occur simultaneously; a conservative box envelope, not confidence interval. If Wlo=0, a finite upper bound isn't established; if Whi=0, no usable water. Missing ranges never substitute zero. If interval A entirely below B, that is a mathematical separation only for the reader-supplied ranges, not a finding of actual cheaper machine or technology superiority. Touching or overlapping intervals are inconclusive; no unsupported universal ranking. Before any comparison, require same ambient/input conditions, whole-system field-inlet/intended use, time horizon, discount basis, THB currency and evidence class. Provenance locator required, declared observed ranges still require human source verification; software cannot certify actual inputs.

## Eight synthetic lanes and pair coverage
Take previously invented discounted cost and usable-water values [stored AW-M02A fixtures](https://github.com/KitvisetLabs/Agro-Atmospheric-Water-Research/blob/f1dab8cf351598281e172f16afbb04547bbf6409/models/aw_m02_synthetic_results.json), original KitvisetLabs scaffold, Apache-2.0 for authorized originals. Independently vary each discounted total ±20% solely to illustrate range arithmetic. Not real estimates, error bars, price variation or forecast. Unknown L7 blocked. 
| lane | lower THB/L in synthetic scenario | upper THB/L |
|---|---:|---:|
|L1|0.375|0.844|
|L2|1.117|2.513|
|L3|2.333|5.250|
|L4|0.833|1.875|
|L5|0.733|1.650|
|L6|1.433|3.225|
|L7|null|null|
|L8|1.077|2.423|

28 unordered lane pairs: 15 overlapping/touching envelopes, 6 strictly separated *mathematical synthetic cases*, 7 blocked from missing L7 data. All carry `actual_ranking:null` for completed pairs. No cheapest claim, no suggested purchase. Even in this deliberately simplified example, many nominal point-orderings do not survive uncertainty. Use [actual quality reporting evidence gate](AW_M04B_QUALITY_INTERVAL_2026-12-29.md), demand/storage timing and treatment loss before any real input. 
L1: real seasonal fog, area/maintenance unknown; L2: cyclic sorbent lifetime + usable release unknown; L3: actual dew-only captured/deployment cost unknown; L4: actual full condenser energy/net usable unknown; L5: matched material/placement/aging unknown; L6: actual energy dispatch and aggregate supply unknown; L7: scientific mechanism and usable yield absent; L8: actual crop/site quality/demand and delivery cost unknown. Do not use a synthetic separate interval to dismiss any lane. 
Abhidhamma lens: Paṭṭhāna [nissaya and conditional examples](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) `29.1–30.1,31.1,34.1`, edition/rights in [AW-M04A](AW_M04A_ABHIDHAMMA_EVIDENCE_GATE_2026-12-29.md). Inspirational examination of conditions and distinct outcomes, not cost-model proof. The interval result independently follows nonnegative ratio arithmetic.

## Reproducibility
[Original code](../scripts/aw_m03_lcow_bounds.mjs), [full 28-pair machine-readable record](../models/aw_m03_lcow_bounds_synthetic.json); `node --test scripts/aw_m03_lcow_bounds.test.mjs`. 12 independent synthetic checks performed in memory (including missing range, possible zero water, mismatch and touching intervals); 12 stored tests include full recomputation, CI pending. Next: independently derive bounds from measured source records, uncertainty/seasonal availability and price/lifetime/treatment evidence, then evaluate robust matched differences; if endpoints correlated, use validated joint scenarios instead of box. No actual field/supply, purchase or water-use approval.
