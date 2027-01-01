# AW-M03LM — Sorbent Heat And Condensation Boundary

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Evan Lipofsky, [US12115488B1 Fig2 background thermal arithmetic discussion](https://patents.google.com/patent/US12115488B1/en). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Patent Fig2 background gives MOF-303 release52kJ/mol and 55.5mol/kg, conditional2886kJ/kg close to rounded2890. Condensation40.65kJ/mol yields2256.075kJ/kg removed heat, not additional electrical work. Source illustrative solar6kWh/m²/day gives idealized7.484kg/m²/day ignoring sensible heating/losses, consistent with rough 7L/m²/day after >3000kJ/kg boundary. Not validated sorbent/device measurement or efficiency; no actual LCOW.

**Reproduce:** [record](aw_m03lm_sorbent_heat_and_condensation_boundary.json), [test](../scripts/aw_m03lm_sorbent_heat_and_condensation_boundary.test.mjs). `node --test scripts/aw_m03lm_sorbent_heat_and_condensation_boundary.test.mjs`.

**Handoff:** Keep original machine and applied crop tracks independent. Seek matched meter logs, declared quality and use case, missing data and denominator before local acceptance. Maintain R163, R226, G03EK, owner ethical links and all discrepancy holds, including R276 Chou/Rivera, R279 Rahman, R281 Hsinhua CP, R282 Dhoje Danda, R283 Taiwan N scope, R284 Pathivara/Arthauli, R285 Khan straw sign, R286 Mejia visual OCR and Suau lab. No station substituted for a generator.
