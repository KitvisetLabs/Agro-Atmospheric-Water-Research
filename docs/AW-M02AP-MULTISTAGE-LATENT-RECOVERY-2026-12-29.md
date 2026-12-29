# AW-M02AP — Multistage passive sorbent paired versus outdoor yield

Research owner Kanutsanan Pongpanna. AW-M02/AW-M03 thermal integration, secondary heat reuse; source preview and new conditional sensitivity.

Wenjun Ying et al., [primary research](https://doi.org/10.1016/j.enconman.2025.120371), December 2025; accessed 2026-12-29, abstract/introduction/preview, not full access and no verified reuse rights. No source figures, tables or code imported.

Ying et al. describe graded release at 70 and 52 °C and different salt composite materials; uptake measured over 12 hours at 60% RH (1.63 and 1.51 g/g) is not liquid yield. The outdoor passive device output reported is 1.23 L/m²/day; controlled indoor 1.79. Ratio 0.6872, not an outdoor loss attributable to a single parameter. They also report a 27.9% laboratory multistage gain over a single-stage unit. No paired absolute single-stage value or matched outdoor comparator in the inspected preview. If and only if the 1.79 figure corresponds to that lab pair, implied single-stage yield is 1.3995 and increment 0.3905 L/m²/day. Comparing the outdoor multistage directly to this inferred indoor single-stage would appear to reverse the comparison, but mixes settings and is not a valid performance inference.

## New acceptance and annual cost sensitivity

At the stated lab relative ratio 1.279 and equal gross scope, a qualified-yield advantage requires r_multi/r_single>1/1.279≈0.78186. A synthetic ratio .7 reverses it, .9 retains it. If the conditional absolute pair operated for 300 identical days with both acceptance one and a synthetic maximum incremental cost budget of one currency unit per extra accepted liter, the annual increment budget would be 117.14 currency units/m², not actual price or yield. Outdoor lifetime days, water quality, additional sorbent cost and maintenance are unknown. Heat reuse does not establish cost-free thermal energy.

## Reproduce / next

Record `aw_m02ap_multistage_latent_recovery.json`. Run `node --test scripts/check-aw-m02ap-multistage-latent-recovery.mjs` (arithmetic only). Obtain matched outdoor one/two stage, synchronized solar/area basis, adsorbent mass, actual heat accounting, per-cycle liquid and quality. Maintain separate uptake and collected/accepted water. No current LCOW winner.
