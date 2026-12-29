# AW-G03AO — Seasonal dual-unit conditional accepted-cost crossover

Research owner: Kanutsanan Pongpanna. Date 2026-12-30 ICT. [Primary source](https://doi.org/10.1016/j.cscee.2024.100855).

The groups from Khalaf et al. are not matched experiments and untreated output bypassed filtration. For illustration only, assume electricity 0.1 USD/kWh, equal daily fixed expense F, single acceptance 1 and dual acceptance .5. Conditional accepted cost single=(F+27.086)/467, dual=(F+35.433)/571.5. Equality F=10.215904 USD/day; single lower at F=0, dual lower at F=20. No evidence that fixed costs are equal or actual electricity/acceptance holds. A smaller raw SEC is insufficient for accepted cost, especially with treatment and season confounding.

Next: Collect matched daily expenditure and accepted output across both groups; compare annual cost and availability. Records `docs/aw_g03ao_dual_accepted_cost_crossover.json`; test `scripts/aw_g03ao_dual_accepted_cost_crossover.test.mjs`.
