# AW-G03AX — Heat recovery cycle energy versus accepted delivery

Research owner: Kanutsanan Pongpanna. IN_PROGRESS. Weng, Wang, Pan & Ge (2024), [publisher abstract](https://doi.org/10.1016/j.enconman.2024.119085); numerical facts, independent calculation, no article redistribution.

Three-bed harvester reported 8.07kg/day at15°C/25% RH; .21kg/kg-sorbent/day. Separate 4h desorption cycle energy12.17→10.65kWh, savings1.52 and12.49%. Do not divide cycle energy by daily output. For same scope energy cost, improved SEC per accepted unit requires accepted yield ratio R=Y_recovery/Y_baseline >10.65/12.17≈.87510. At toy baseline accepted 1 L and recovery .85 L, 12.529>12.17 kWh/L (worse); at .9 L,11.833<12.17. Hypothetical units not observed, energy price, cost scope, ancillary energy, acceptance unknown.

Paṭṭhāna-inspired conditional analysis separates conditions, outcomes and unknowns; does not substitute for physical evidence. Input docs/aw_g03ax_heat_recovery_accepted_break_even.json. Reproduce `node --test scripts/aw_g03ax_heat_recovery_accepted_break_even.test.mjs`. Next: measure accepted output in both 4h desorption runs, ancillary energy and cost.
