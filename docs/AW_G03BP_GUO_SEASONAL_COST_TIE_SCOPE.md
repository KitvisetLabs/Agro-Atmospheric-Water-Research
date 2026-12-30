# AW-G03BP: Seasonal raw yield ratio and conditional accepted-water cost tie
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Leyang Guo, Jingsong Feng, Shengda Xu, Yanpeng Cui, Junjie Zhang, Yang Yang, Zichuang Wang, Ming Yang & Daolun Feng (2026), [primary source](https://doi.org/10.1016/j.cej.2026.182597). Publisher indexed abstract/highlights https://www.sciencedirect.com/science/article/pii/S1385894726100606; exact full text inaccessible, rights unconfirmed, facts only.

Source reports summer vs autumn average16.8 and12L/m²/day, nominal ratio1.4. Equal days/cost and equal acceptance assumption gives raw unit-cost ratio1.4 between lower and higher yield. Invented acceptance .70 and .98 exactly tie accepted output11.76 despite unequal raw yields. No actual ratios, price, lifetime, quality or site inference.

## Method and handoff
[JSON](aw_g03bp_guo_seasonal_cost_tie_scope.json); run `node --test scripts/aw_g03bp_guo_seasonal_cost_tie_scope.test.mjs`. Arithmetic and controls are original, not local observations. Abhidhamma distinction of conditioned evidence is methodological only. Actual accepted water remains unknown.

Next: Paid seasonal cost, matched service duration, actual accepted litres and storage losses.
