# AW-G03RC — Vietnam Rice Irrigation Axis Hold

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** Ngo Thanh Son and Nguyen Thu Ha (2021), [Vietnam Journal of Agricultural Sciences 4(3):1117–1130 DOI10.31817/vjas.2021.4.3.02 pp1124 and1127 Table6 visually verified](https://eng.vjas.vn/index.php/vjas/article/download/238/111/3005). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Page1124 prose maps W0/W1/W2 irrigation to 3605/2695/2000 m³/ha, implying 25.24% and44.52% savings. Visually verified Table6 repeats these volumes down N0/N1/N2 within each W group; literal W1N2 5700/2000=2.85 vs printed WUE2.12. Dividing by prose's W1 volume2695 gives2.115, consistent with rounding, but assignment remains unconfirmed. Methods labels −20/−30kPa while describing −20/−30cm standing water depth. Hold row axis and sensor definition; no Thai setpoint or demand.

**Reproduce:** [record](aw_g03rc_vietnam_rice_irrigation_axis_hold.json), [test](../scripts/aw_g03rc_vietnam_rice_irrigation_axis_hold.test.mjs). `node --test scripts/aw_g03rc_vietnam_rice_irrigation_axis_hold.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve historical holds including R297–R304. No station substitutes for AWG or crop clearance.
