# AW-M01AN — TEC humidity–dew point and battery boundary

Research owner: Kanutsanan Pongpanna. Workstream AW-M01, active condensation, source-reported data and original conditional numerical analysis only.

Source: Pankaj Sangle et al., [Sustainable water extraction using Peltier-assisted atmospheric water recovery system](https://doi.org/10.1007/s42452-026-08467-7), 2026, version of record 2026-03-26; accessed 2026-12-29. Publisher text, exact reuse license not established, no imported code or illustrations.

## Findings

The paper reports one-hour trials. At 30 °C the reported rates are 8 and 24 mL/h for 40% and 80% RH respectively (sections 2.5.2 and 3.2). The usual surface depression reported elsewhere is 10–12 °C. Using the source's Magnus constants (section 2.1), the calculated dew points at those RH endpoints are about 14.9 and 26.2 °C. At the low endpoint the required depression is about 15.1 °C, greater than the stated typical range. This is a diagnostic of missing *paired* surface measurements, not proof that the observed water is false. Local colder areas, measurement uncertainty and source operating variations remain unresolved. The hourly rate triples but this is not a 24-hour trial.

Sangle et al. [same source, sections 2.2, 2.6, 3.3](https://doi.org/10.1007/s42452-026-08467-7) describe a 12 V × 8 Ah battery and estimated average 0.38 L/kWh. Nominal stored energy is 96 Wh, not measured usable energy. **Hypothetical only:** if the maximum 24 mL/h and estimated average were simultaneous at an identical boundary, load would be 63.16 W, ideal battery-only duration 1.52 h, and liquid 36.48 mL before losses. They are not verified paired values. Discharge allowance, conversion, fans, sunlight and battery charging must be recorded, so no all-night operation or cost conclusion follows.

The authors report TDS below 150 ppm (section 2.4); this is not comprehensive chemical or microbial testing. Neither accepted liters nor actual LCOW is known. Keep farmer use-case and intended water grade as separate gates; solar electricity is not zero lifecycle cost.

## Reproduce / handoff

Record `aw_m01an_tec_dewpoint_battery.json`; run `node --test scripts/check-aw-m01an-tec-dewpoint-battery.mjs`. The test verifies algebra and evidence boundaries, not physical performance. Next acquire synchronized ambient RH/T, minimum and area-averaged cold surface T, mass collection, PV and battery energy, and water quality. Retain low-RH adverse or zero yield and do not rank against other water machines without matched conditions.
