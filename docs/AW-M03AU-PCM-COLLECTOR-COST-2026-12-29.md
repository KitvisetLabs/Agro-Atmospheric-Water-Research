# AW-M03AU — PCM collector cost and multi-metric confounding

Research owner Kanutsanan Pongpanna. AW-M03 thermal storage and lifecycle economics. Agrawal and Kumar, [2025 primary research](https://doi.org/10.1016/j.solmat.2024.113343), publisher abstract/method snippets accessed 29 Dec 2026. No full paper or verified reuse license. Source reports experiments at SVNIT in dry February, 23–28 °C and humidity ratio 0.006–0.008 kg/kg dry air, collector 4.86 m² and 25 kg desiccant in comparison.

PCM with silica gel maximum 4.25 L/day and model cost $0.11/L; without PCM using molecular sieve maximum 4.40 L/day, cost $0.092/L. Derived maxima per collector area 0.8745 versus 0.9053 L/m²/day; per dry sorbent 0.170 versus 0.176 L/kg/day. Thermal and exergy percentages favor the silica/PCM combination (30.06/7.98 versus 18.27/2.84), whereas overall efficiency favors the other (9.71 versus 10.21%). Different metric and different sorbent. The comparison cannot isolate PCM treatment from material; no raw same-sorbent pairs inspected. The source reports water suitability, but analyte-specific and intended-use data not available in preview.

## Conditional economic boundary

If reported levelized cost is per gross liter (basis unconfirmed), with all other costs matched and unchanged, the cheaper configuration remains cheaper on accepted liters only if its acceptance relative to PCM/silica exceeds .092/.11=0.83636. At PCM acceptance one and other .8, other accepted cost .115 USD/L exceeds .11; at .9 it is .10222 and still lower. Not observed rates; no source cost input, lifetime or service days disclosed here. Never multiply maximum day by annual days as verified yield. Solar heat storage may shift timing and reliability without improving gross cost rank.

## Handoff

`aw_m03au_pcm_collector_cost.json`, `node --test scripts/check-aw-m03au-pcm-collector-cost.mjs`. Extract same-sorbent PCM on/off, day/night collected volumes and actual full energy, capital, replacement, treatment and accepted water. No local price, water safety or choice of machine inferred.
