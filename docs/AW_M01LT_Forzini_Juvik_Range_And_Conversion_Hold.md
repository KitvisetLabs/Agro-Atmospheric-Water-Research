# AW-M01LT — forzini juvik range and conversion hold

Research-owner: Kanutsanan Pongpanna | Source scope, not local validation.

**Research partition:** original_machine, not double counted.

**Primary evidence:** Eleonora Forzini (2025), doctoral dissertation, Chapter 2, abstract p44, Table 2.1 pp48–49, Eq 2.1 p50, Table S2.2 p63, [University of Florence primary dissertation](https://flore.unifi.it/retrieve/a4371492-e757-4979-8b02-0c04538aa5da/PhD_Thesis_E._Forzini_Final.pdf). Citation and independently derived factual arithmetic only; no reproduced tables or redistribution permission assumed.

The author's eight-year SASSCAL analysis used physical Juvik fog-water collectors, not a humidity-based water-yield proxy. Table 2.1 and S2.2 show Vogelfederberg 155 mm/year, above the 149.8 maximum in the abstract by 5.2 mm/year. Table 2.1's estimated 1550 L/m²/year does not follow the printed Equation 2.1 as entered (155×200/515×10000/1000≈601.94). The text and equation also differ in how the depth denominator is described; preserve both without declaring a corrected volume. Nine of 13 station series had gaps. Request original gauge calibration and raw series in a future source audit, not a field-supply inference.

**Reproduce:** [record](aw_m01lt_forzini_juvik_range_and_conversion_hold.json), [test](../scripts/aw_m01lt_forzini_juvik_range_and_conversion_hold.test.mjs). `node --test scripts/aw_m01lt_forzini_juvik_range_and_conversion_hold.test.mjs`.

**Handoff:** Distinguish machine performance and qualified crop delivery. [Owner strategy](../README.md) G1/G2/G4 requires rights, matched seasonal baseline, maintenance/downtime, quality, demand and LCOW gates. Preserve all historical holds including R297–R300. No station substitutes for AWG or crop clearance.
