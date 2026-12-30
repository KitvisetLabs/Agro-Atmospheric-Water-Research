# AW-G03CZ — MENDOZA TARIFF PERIOD COST SCOPE
Research-owner: Kanutsanan Pongpanna
Status: modeled source scope; no actual field outcome.

Source: Julio A. Mendoza-Escamilla, Francisco Josué Hernandez-Rangel, Pedro Cruz-Alcántar, María Zenaida Saavedra-Leos, Josefa Morales-Morales, Rafael A. Figueroa-Diaz, César Manuel Valencia-Castillo and Francisco J. Martinez-Lopez (2019-08-09), Appl. Sci. 9(16):3278 [primary DOI](https://doi.org/10.3390/app9163278); [publisher](https://www.mdpi.com/2076-3417/9/16/3278), CC BY 4.0; accessed 2026-12-30 ICT. Distinct from earlier Woo-García HVAC comparator AW-M04W.

Historical paper gives grid tariff tiers .062/.077/.221 USD/kWh and quoted .0093–.038 USD/L, despite PV scenario and Section3.3 Jan/Feb wording vs abstract Jan/Aug. Conditional selected compressor-hours model yields August .02835/.03521/.10106 and January .08108/.10069/.28899 USD/L, not reproduction of Fig10. Exact billed energy/tier/time and LCOW missing; no current pricing.

Machine-readable [record](../docs/aw_g03cz_mendoza_tariff_period_cost_scope.json), [test](../scripts/aw_g03cz_mendoza_tariff_period_cost_scope.test.mjs); reproduce `node --test scripts/aw_g03cz_mendoza_tariff_period_cost_scope.test.mjs`. No new experiment, no installation or quality clearance.

Next: obtain paired independent field measurements, costs, usable supply and rights. Cross-repo integration only measurement methodology, not field/site transfer.
