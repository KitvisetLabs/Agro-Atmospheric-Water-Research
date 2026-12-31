# AW-M02FW — MAGRINI HVAC DEMAND INTERACTION

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source scope, not local validation.

**Primary evidence:** Anna Magrini, Lucia Cattani, Marco Cartesegna, Lorenza Magnani, [Sustainability 9(8) (2017), 1309, §5](https://doi.org/10.3390/su9081309). Publisher open access; acknowledgment states technical content patented/copyrighted by SEAS; no replication of protected design or assertion of open hardware; facts and original arithmetic only.

Preliminary simulated UAE hotel HVAC design, not actual field or commercial operation: design conditions35°C/60% RH, output70.3m³/day and nominal demand share47%, conditional inferred nominal149.57m³/day. Average annual demand coverage >24% and July–Sept >38% are separate simulated windows; model neglects transients. Synthetic common baseline100, management saving30 and unchanged gross eligible AW24 yields residual external46 and total reduction54%, while AW covers24/70=34.29% of reduced demand, not original demand. If changed management alters cooling load or water availability, additive 54% no longer justified. Source leaves cost comparison to future work; no patent license, potable qualification, actual field or lifecycle cost.

**Reproduce:** [machine-readable record](aw_m02fw_magrini_hvac_demand_interaction.json), [test](../scripts/aw_m02fw_magrini_hvac_demand_interaction.test.mjs). `node --test scripts/aw_m02fw_magrini_hvac_demand_interaction.test.mjs`.

**Handoff:** [machine-first](OWNER_SCOPE_MACHINE_FIRST.md), [Pangola/rice every cycle](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md), [supplement marginal service](AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md). Apply conditioned reasoning as methodological discipline, not causal proof. Actual local delivery, qualified water, potable clearance and LCOW remain unknown.
