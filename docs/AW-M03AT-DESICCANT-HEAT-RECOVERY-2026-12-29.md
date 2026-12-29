# AW-M03AT — Desiccant heat-recovery savings and boundary reversal

Research owner: Kanutsanan Pongpanna. AW-M03 hybrid thermal recovery; source modeling and independent conditional arithmetic.

Ahmed, Elbassoussi and Zubair, [2026 primary article](https://doi.org/10.1016/j.tsep.2025.104465), publisher abstract/highlights accessed 2026-12-29; [authors' institution record](https://pure.kfupm.edu.sa/en/publications/innovative-energy-efficient-desiccant-based-atmospheric-water-har/). Publisher labels open access, precise reuse terms not verified; factual reference only. The authors describe a closed liquid-desiccant loop with heat-pump recovery and extraction/injection balancing; the model was compared to experimental data. No full trial time series or raw data available here.

The highlighted specific-energy pair is 335 versus 191 kJ/kg (source says power but units are energy per water mass); savings 144 kJ/kg, 42.99%. The abstract's explicit zero-enthalpy-pinch model pair is 280 versus 114 kJ/kg: savings 166 kJ/kg, 59.29%. These are separate reported conditions; do not select the lowest number as measured system performance. The stated critical pinch near 46 kJ/kg has a different role; do not substitute it for parasitic energy. 114 kJ/kg = 0.03167 kWh/kg at that model boundary, not verified full electrical input.

## New sensitivity

Let uncounted extra energy of the extraction alternative relative to a fully counted baseline be e ≥ 0 per kg gross (synthetic, not measured). At unchanged accepted fractions the modeled benefit requires e < 144 or e < 166 respectively. At e=150, the first case loses its advantage, while the second retains 16 kJ/kg. For baseline acceptance one and alternative r, the strict comparison is (E_alt+e)/r < E_base. At e=0, thresholds are r>0.57015 versus r>0.40714. At r=.5 only the zero-pinch modeled case retains a benefit; at e=150 and r=.9 neither does. This is a stress test of missing auxiliary cost and usable-water denominator, not an empirical rejection rate. No electricity price, lifetime, capital or actual Thai deployment claim.

## Reproduce / handoff

Machine record `aw_m03at_desiccant_heat_recovery.json`. Run `node --test scripts/check-aw-m03at-desiccant-heat-recovery.mjs`. Seek complete model/boundary, source experimental validation details, paired metered heat/electricity and liquid quality/recovery; keep thermal and electrical equivalent units separate until justified. No LCOW ranking until actual usable water and all lifecycle costs are available.
