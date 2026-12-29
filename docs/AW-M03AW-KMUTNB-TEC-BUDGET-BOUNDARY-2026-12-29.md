# AW-M03AW — Thai TEC prototype budget versus accepted-water cost sensitivity

Research owner Kanutsanan Pongpanna. AW-M03 economics, complementary to AW-M01AQ mechanism. KMUTNB project by ชานนท์ พิการัตน์, เวทิศ วงชารี, สุนิธิ ดอกพรมลา, [academic 2024 primary thesis and project](https://mae.eng.kmutnb.ac.th/projects/cmoi2lo6s0010ncyrxlqtgt9l), [appendix A printed pp81–84](https://mae.eng.kmutnb.ac.th/api/files/projects/cmoi2lo6s0010ncyrxlqtgt9l/FINAL-AM-2568-005-2a59fd80.Final_file.043011.pdf#page=102) accessed 29 Dec 2026, university copyright. No source table or code reproduced.

Source p2 budget 10,000 THB and Appendix A itemized total17,107 THB, difference7,107 (71.07%). Includes experimental thermometer listed2,675 THB; subtraction leaves14,432 but is not necessarily production machine CAPEX, because component inventory, donated equipment, solar and replacement inclusion unclear. Source Table4.4 5 V ×0.1153 A =0.5765 W, printed0.7765 W; preserve arithmetic discrepancy, don't change historical table. The separately reported total 274.6089 W is not a synchronized full-run kWh record.

## Conditional cost example (not actual LCOW)

Assume 300 eight-hour windows/year, 5 years, constant mean 0.1192 L/window from the three trials, all accepted, zero discount, no failure, maintenance or replacement. Hypothetical lifetime178.8 L compared with 30,000 L if incorrectly substituting target20 L/day. Listed capital-only ratio 95.68 THB/L vs0.5702; factor167.79. Constant full-load and synthetic tariff4 THB/kWh imply energy-only 73.72 THB/L, combined roughly169.40, excluding quality, lifetime and other costs. No current electricity price, actual local capacity, actual cash cost or water approval implied. If accepted fraction falls, cost per accepted liter rises; if real duty or capital differs, redo. This demonstrates why low hardware price and a target yield alone do not imply cheap water.

## Handoff

`aw_m03aw_kmutnb_tec_budget_boundary.json`, `node --test scripts/check-aw-m03aw-kmutnb-tec-budget-boundary.mjs`. Read source-pinned AW-M01AQ; obtain eligible installed bill, actual energy time series, lifetime, repair and accepted water quality; separate educational test instrumentation from deployed CAPEX. No procurement or recommendation.
