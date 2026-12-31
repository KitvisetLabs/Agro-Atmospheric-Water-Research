# AW-M03FT — ESFE CONDENSATION SURFACE MODEL BOUNDARY

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Source scope, not local validation.

**Primary evidence:** M. Hemmat Esfe, S. Esfandeh, D. Toghraie, [Case Studies in Thermal Engineering 28:101473 (2021), DOI 10.1016/j.csite.2021.101473, publisher abstract](https://www.sciencedirect.com/science/article/pii/S2214157X21006365). Publisher open access CC subtype unverified; facts and original arithmetic only.

Twelve numerical cases, fixed35°C/80% RH, cold surface1–12°C. Peak modeled condensation .323kg/m²/h; stated gain36.8% for reducing surface by11°C implies comparator .323/1.368=.23611kg/m²/h if matched endpoints. Illustrative .05m² cold area gives .01615kg/h peak, not liquid delivery. Condensing surface area is not occupied ground/solar aperture. Lower temperature may raise cooling energy, absent full energy balance; no measured net water or local operation.

**Reproduce:** [machine-readable record](aw_m03ft_esfe_condensation_surface_model_boundary.json), [test](../scripts/aw_m03ft_esfe_condensation_surface_model_boundary.test.mjs). `node --test scripts/aw_m03ft_esfe_condensation_surface_model_boundary.test.mjs`.

**Handoff:** [machine-first](OWNER_SCOPE_MACHINE_FIRST.md), [Pangola/rice every cycle](AWG_PANGOLA_RICE_EVERY_CYCLE_2026-12-31.md), [supplement marginal service](AW_G03EK_MARGINAL_ELIGIBLE_FIELD_DELIVERY.md). Apply conditioned reasoning as methodological discipline, not causal proof. Actual local delivery, qualified water, potable clearance and LCOW remain unknown.
