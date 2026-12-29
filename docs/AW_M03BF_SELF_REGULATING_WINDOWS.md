# AW-M03BF — Self-regulating condenser: measured windows, not annual forecast

Owner/workstream: AW-M03; IN_PROGRESS; machine-first gross-to-accepted cost.

Kutlu, Erdinc & Tapia-Brito (2026), [primary Table 1](https://doi.org/10.65582/aifsc.2026.015), reports three tests: indoor 36 h 11.9 L/10.44 kWh, outdoor 24 h 7.0 L/7.2 kWh, indoor 24 h 4.5 L/7.2 kWh. Device electricity includes all tested loads. Original arithmetic: 0.87731, 1.02857 and 1.6 kWh/gross L; pooled 84 h, 23.4 L, 24.84 kWh = 1.06154 kWh/L, not arithmetic mean 1.16863. This pooled metric is only a description of these windows, not annual performance. Equal electricity in the 24 h cases gives the outdoor profile 55.56% more gross liquid. For quality fractions q_out and q_in, outdoor energy cost per accepted liter is lower only if q_out/q_in > 9/14; equal q preserves the ranking. Neither fraction was measured here. Article CC BY 4.0, accessed 2026-12-29; no copied figures. §3.3 cost excludes nonenergy costs. No potable, agricultural intended-use approval or construction instruction.

Run `node --test scripts/aw_m03bf_self_regulating_windows.test.mjs`. Next: measured usable yield, repeated paired environment windows, capital and replacement terms. Do not assume that a particular fan setting produces the lowest whole-device SEC.
