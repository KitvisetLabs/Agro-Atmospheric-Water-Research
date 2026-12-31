# AW-M02GN — CONDENSATE PRELIMINARY COST RESIDUAL

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source scope, not local validation.

**Research partition:** original_machine. Independent artifact, not double counted.

**Correction notice:** see independent row reconciliation at the end; printed totals are not independently recomputed totals.

**Primary evidence:** Ermes, Maciel, Sahdo (2020), [ENSUS 2020 primary PDF Tables1–2 p7 and Table5 pp10–11](https://repositorio.ufsc.br/bitstream/handle/123456789/229635/ENSUS_2020_paper_158.pdf?isAllowed=y&sequence=1). Primary-source factual extraction only; exact reuse license unverified; no copied text or figures.

Manaus institution 53 existing ACs; two time-window measurements per equipment class. Weighted later-window flow×reported daily hours gives2150.85L/day and22 workdays47318.7L/month, estimates not observed system delivery. Table5 budget BRL16771.10, proposed utility tariff25.30/m³. Derived hypothetical tariff savings54.4165/day and1197.1631/month, unlike quoted30.30/day and1214.40/month (30.30×22=666.60), unresolved. Gross simple payback14.009months at derived hypothetical savings; institution actually uses a well, so this tariff is counterfactual, actual pumping energy costs and qualified use unmeasured. No LCOW/financial return claim.

**Reproduce:** [machine-readable record](aw_m02gn_condensate_preliminary_cost_residual.json), [test](../scripts/aw_m02gn_condensate_preliminary_cost_residual.test.mjs). `node --test scripts/aw_m02gn_condensate_preliminary_cost_residual.test.mjs`.

**Handoff:** [all-16](OWNER_ALL16_SCALABLE_RESEARCH_DIRECTIVE_2026-12-31.md), [machine-first](OWNER_SCOPE_MACHINE_FIRST.md), [Pangola/rice every cycle](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md), [supplement marginal service](AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md). Apply conditioned reasoning as methodological discipline, not causal proof. Actual local delivery, qualified water, potable clearance and LCOW remain unknown.

## R163 independent correction — printed p92, PDF page7

The previous paragraph incorrectly described the printed daily 2150.85 L as the sum of row factors. The independently reopened screenshot confirms Midea row count7 ×2.15 L/h ×15h=225.75 L/day, versus source printed255.75. Other rows agree. Printed daily2150.85 (sum of printed rows) and monthly47318.7 are preserved as source claims; independently recomputed sum2120.85 L/day and 22-day46658.7 L, residual30/day and660/month. At counterfactual tariff25.30 BRL/m³, independently recalculated53.657505/day,1180.46511/month; budget16771.10 gives14.2071967 months simple gross payback, not actual. Previous conditional arithmetic based on printed totals remains historical only. The institution uses a well; actual eligible volume, avoided cost and LCOW unknown. Prior [immutable packet](https://github.com/KitvisetLabs/Agro-Atmospheric-Water-Research/blob/2fbd13a935c20cc7e68624521f5586669967c0ca/docs/aw_m02gn_condensate_preliminary_cost_residual.json) is retained. This is a correction, not an additional independent source.
