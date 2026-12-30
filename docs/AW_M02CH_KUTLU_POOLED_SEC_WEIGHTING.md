# AW-M02CH: Measured compressor AWG three-window energy ratio
Research owner: Kanutsanan Pongpanna; status IN_PROGRESS, 2026-12-30.

## Source and scope
Cagri Kutlu, Mehmet Tahir Erdinc & Emmanuel Tapia-Brito (2026), [primary source](https://doi.org/10.65582/aifsc.2026.015). Primary CC BY4.0 PDF Table1 https://caravelpress.com/journals/aifsc/articles/2026.015/aifsc.2026.015.pdf#page=5; independent arithmetic.

Three distinct measured runs total 23.4 L and 24.84 kWh (ratio 1.06154 kWh/L), versus unweighted mean of three ratios 1.16863. Pool is volume-weighted descriptive only, not equal-site annual prediction; 36h indoor and 24h two profiles differ. Qualified water and full lifetime cost unknown.

## Method and handoff
Source register [JSON](aw_m02ch_kutlu_pooled_sec_weighting.json); run `node --test scripts/aw_m02ch_kutlu_pooled_sec_weighting.test.mjs`. Calculations and adverse controls are original, not local observations. Abhidhamma condition-specific method separates input, condition, inference and unknown, not scientific proof. No actual accepted water or approval.

Next: Independent representative duty distribution and accepted volume.
