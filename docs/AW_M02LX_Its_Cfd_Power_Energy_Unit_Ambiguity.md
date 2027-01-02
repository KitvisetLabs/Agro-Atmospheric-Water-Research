# AW-M02LX — its cfd power energy unit ambiguity

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Muhamad Humam Safi'i (2023), Institut Teknologi Sepuluh Nopember undergraduate thesis, institutional abstract, [ITS primary repository abstract (indexed text, direct PDF inaccessible)](https://repository.its.ac.id/96946/). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

The institutional abstract reports computational fluid dynamics water rate 55 mL/h and an inlet–outlet mass flow error 2.48% (not measured water recovery). Conditional 48-hour modeled volume would be 2.64 L. Printed 8.9 Kw over 48 h has ambiguous power-versus-total-energy semantics; literal constant 8.9 kW would imply 161.82 kWh/L, while 8.9 kWh total would imply 3.37 kWh/L. Neither is accepted: no full methods, independent wall power or collected-water meter accessible. This deliberately avoids treating simulation as machine field performance.

**Reproduce:** [record](aw_m02lx_its_cfd_power_energy_unit_ambiguity.json), [test](../scripts/aw_m02lx_its_cfd_power_energy_unit_ambiguity.test.mjs). `node --test scripts/aw_m02lx_its_cfd_power_energy_unit_ambiguity.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical holds including R297–R302. No station substitutes for AWG or crop clearance.
