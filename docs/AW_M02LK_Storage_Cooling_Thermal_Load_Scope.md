# AW-M02LK — storage cooling thermal load scope

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Sharon Dulberg and Chen Nechemia (2025), Watergen patent, [US12246283B2, storage tank example and cooling compartment](https://patents.google.com/patent/US12246283B2/en). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

Patent grants cooling/storage architecture; example 10 L tank is a domestic storage volume, not harvested production. Illustrative sensible heat for 10 L, assumed 1kg/L, cp4.186kJ/kg/K, 10K difference =418.6kJ=0.11628kWh thermal. Not wall-electric input (COP, losses, pumps, duty and simultaneous production unknown); patent is not measured performance or a license. Include treated-water storage service separately from harvest in strategy LCOW.

**Reproduce:** [record](aw_m02lk_storage_cooling_thermal_load_scope.json), [test](../scripts/aw_m02lk_storage_cooling_thermal_load_scope.test.mjs). `node --test scripts/aw_m02lk_storage_cooling_thermal_load_scope.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical discrepancies, R289 date/navigation correction and MOF ownership denominator; no station substitutes for AWG or crop clearance.
