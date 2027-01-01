# AW-M02LE — Tank Level Stop Energy Boundary

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Reuben Paul Vollmer II and Tyler Breton, [US20230338892A1 water level sensor and threshold disclosure](https://patents.google.com/patent/US20230338892A1/en). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

The patent describes water level threshold-based disablement. Fictional day: 10 h running at .4kW and 14 h standby at .02kW, 5 L gross collection. Running-only 4kWh/5L=.8kWh/L versus illustrative whole-day 4.28/5=.856kWh/L; an inactive period cannot be presumed zero. No measured device data, qualified output, or LCOW. No installation claim.

**Reproduce:** [record](aw_m02le_tank_level_stop_energy_boundary.json), [test](../scripts/aw_m02le_tank_level_stop_energy_boundary.test.mjs). `node --test scripts/aw_m02le_tank_level_stop_energy_boundary.test.mjs`.

**Handoff:** Keep original machine and applied crop tracks independent. Seek matched meter logs, declared quality and use case, missing data and denominator before local acceptance. Maintain R163, R226, G03EK, owner ethical links and all discrepancy holds, including R276 Chou/Rivera, R279 Rahman, R281 Hsinhua CP, R282 Dhoje Danda, R283 Taiwan N scope and Suau lab. No station substituted for a generator.
