# AW-M02T — Six-day PV sorption desorption-energy table reconciliation

Jiang et al., [Energy Conversion & Management 347:120576](https://doi.org/10.1016/j.enconman.2025.120576) (volume 1 Jan 2026). Previous E060 had abstract and introduction, this round inspected indexed publisher [Table 4](https://www.sciencedirect.com/science/article/abs/pii/S0196890425011008), 24 cycle entries. Full article/raw data and license not acquired; only independent aggregates, not a reproduced table.

Summing the four cycles per day for six days gives 2.430 kWh listed PV supply, 8.757 battery supply, 10.379 electricity consumed by ESA stage, and 0.972 kg water. The ratio of sums is 10.678 kWh/kg for ESA or 11.509 kWh/kg for PV+battery listed supply. The direct PV share of these listed stage supplies is 21.72%; this does **not** mean the remainder was grid energy or that battery recharge was non-solar. Do not add supply and consumption as separate costs.

The last listed cycle yields 0 g yet consumes 0.384 kWh ESA; removing this failure would lower aggregate ratio by 0.395 kWh/kg without added water. Keep it in denominator accounting. The abstract reports 2.59 laboratory and 4.86 winter SEC under other conditions; Table 4 ratios differ, not proven contradiction unless run boundary and mass/energy/time accounting match. Full-system load, charge origin/balance, water acceptance and actual paid costs are unknown. No actual local performance.

Abhidhamma-inspired method: separate conditional flows, retain adverse event, avoid favoring headline figure; reconcile with complete time series before choosing technology. No doctrine as experimental proof. No construction or operating procedure reproduced.

[Data](aw_m02t_pv_six_day_energy.json); `node --test scripts/aw_m02t.test.mjs`.
