# AW-G03QK — bukidnon rice productivity inverse discrepancy

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** special_applied_agriculture, not double counted.

**Primary evidence:** Olila and Ang (2017), [CMU Journal of Science Table3 printed p34](https://js.cmu.edu.ph/dev/uploads/Determination_of_Water_Requirement_for_Alternate_Wetting_and_Dring_Irrigation_Method_of_Lowland_Rice_in_Bukidnon.pdf#page=8). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Philippines Table3 prints water-used ha-mm2343 vs1440 (38.54% difference), WPI1.85→3.03 (+63.78%); inverse water/kg reduction conditional 38.94%, not 64% savings claimed in prose. Keep source unit typography and raw data hold; no conversion to Thai seasonal demand or setpoints. Computed FDR6.16 L/s/ha distinct from measured plot water, no extrapolation to AWG design.

**Reproduce:** [record](aw_g03qk_bukidnon_rice_productivity_inverse_discrepancy.json), [test](../scripts/aw_g03qk_bukidnon_rice_productivity_inverse_discrepancy.test.mjs). `node --test scripts/aw_g03qk_bukidnon_rice_productivity_inverse_discrepancy.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical discrepancies, R292 DLD DMRT clarification, R293 Thai IoT WP scope and Salvador ETP, R294 crop runtime not volume and Margonda monthly unit, R295 Red River WP and Toraja rainfree/calendar. No station substitutes for AWG or crop clearance.
