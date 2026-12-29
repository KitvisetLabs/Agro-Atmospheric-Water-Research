# AW-M02B — comparative mass-balance and no-condensation controls (2026-12-29)

Task AW-M02; input main `0cf64c4ec98164e25e7b7ce677cfa44ac1a6a291`. **MODEL_ONLY / synthetic**; no field conditions, machine performance, cost or water-quality results. Owner machine-first [scope](OWNER_SCOPE_MACHINE_FIRST.md), prior [LCOW model](AW_M02A_LCOW_MODEL_2026-12-29.md) and [eight evidence records](AW_M01B_MACHINE_EVIDENCE_2026-12-29.md).

## Method, source and rights
- Richard G. Allen, Luis S. Pereira, Dirk Raes, Martin Smith, FAO Irrigation and Drainage Paper 56 (1998), [chapter 3 eq. 11](https://www.fao.org/4/X0490E/x0490e07.htm), [edition and copyright](https://www.fao.org/4/X0490E/X0490E00.htm), accessed 2026-12-29. Saturation vapor pressure in kPa via the empirical exponential formula; compare to two published arithmetic examples (15°C and 24.5°C). Approximate condensation latent heat 2.45 MJ/kg near 20°C is thermal energy only (not electrical consumption, not the entire cooling load, not a universal theoretical minimum work).
- FAO, *Farm structures in tropical climates*, [1988 online edition](https://www.fao.org/4/s1250e/s1250e00.htm), [chapter 7, moist air properties](https://www.fao.org/4/s1250e/S1250E0r.htm), accessed 2026-12-29. Dalton partial pressure and ideal gas/dry-air mass basis: calculate dry-air mass from inlet volume, partial dry air pressure and absolute temperature. Humidity ratio is water mass per dry-air mass; not per total moist air. No copyrighted code, tables, illustrations or prose imported; these are independently implemented mathematical relationships and invented inputs. Source publication rights retained, no claim of open-source publication license.
- Condenser: equilibrium vapor ratio at specified cooler outlet temperature, limited by initial humidity ratio, multiplied by dry-air mass. This is an ideal single-pass screen on fixed inlet conditions and equal pressure, not an equipment curve; rejects negative temperatures/icing, warming outlet and invalid RH. Fog: suspended liquid water only, using concentration × projected wind-normal area × velocity × event duration × hypothetical capture fraction. Do not credit rainfall or count RH as fog mass. Sorbent: smaller of fresh available vapor and cyclic material capacity, then multiply release and collection fractions. Chained/hybrid capture on a shared air stream may not exceed fresh vapor; storage/recirculation require additional balance terms. All measurements must use consistent units, density and uncertainty; no water volume or quality assumption in this packet.

## Synthetic scenario outputs, not machine measurements
| Air temperature | RH | Inlet volume | Outlet temperature | Available vapor kg | Ideal condensed kg | Approx. latent thermal kWh |
|---|---:|---:|---:|---:|---:|---:|
| 30°C | 35% | 1000 m³ | 15°C | 10.615 | 0 | 0 |
| 30°C | 65% | 1000 m³ | 15°C | 19.713 | 7.653 | 5.208 |
| 30°C | 90% | 1000 m³ | 15°C | 27.295 | 15.364 | 10.456 |

All pressure 101.325 kPa. At low humidity cooling to 15°C yields no equilibrium condensate in this model, even though sensible cooling costs energy. Raising humidity at the same controlled conditions permits much greater output; no annual extrapolation. Synthetic fog: 0.72 kg incident suspended liquid, 0.18 kg captured at 25% efficiency. Synthetic sorbent: 1 kg captured, 0.8 kg released, 0.72 kg collected. None are usable liters. Shared fresh 10 kg, capture claims 6+5 kg fail mass conservation; 6+4 merely pass mass arithmetic, not performance evidence.

| Lane | This increment / specific next evidence |
|---|---|
| L1 | Droplet control mass model; next measure actual liquid water content, projected area, wind-normal velocity, capture efficiency and rain exclusion. |
| L2 | Working-capacity/recovery gate; measure full repeated cycles and regeneration inputs, degradation, leaching. |
| L3 | Negative condensation control; actual radiative surface temperature/time and drainage losses needed. |
| L4 | Matched 3-condition condenser bound; sensible and latent loads, actual duty/energy and water capture required before LCOW. |
| L5 | Capture coefficient is a hypothesis, not a measured material effect; paired material/control under same inlet and geometry. |
| L6 | Shared fresh-vapor constraint catches double counting; separate electrical vs thermal input, energy source and recirculation. |
| L7 | Mass falsifier, not novel physics: measured claimed release exceeding all accounted inflows/storage change triggers audit before any discovery claim. |
| L8 | All usable water and actual LCOW null; qualified lab, point-of-use testing and mutually exclusive treatment losses needed. |

## Handoff / reproducibility
`node --test scripts/aw_m02_mass.test.mjs` at root (Node 18+). [Original JS](../scripts/aw_m02_mass.mjs); [fixtures/results](../models/aw_m02_mass_synthetic.json). 16 independent assertions exercised in-memory before commit; 17 stored Node tests including recomputation plus existing AW-M02A lifecycle tests are specified in CI. Check exact GitHub CI result; do not infer a pass from this document. No site, machine build, cost estimates, real-water claim or potable-water use. AW-M02 remains open: integrate measured in/out mass, actual full-system energy and usable yield into AW-M02A; calibrate each architecture and run matched-cost sensitivity only with comparable verified records. If actual inputs unknown, retain null. Next AW-M03 compare farmer-accessible fully bounded configurations and AW-M04 staged protocols with safety review. No weather-station work.
