# AW-M03AQ — Chile numerical VCR SEC aggregation

**Research owner:** Kanutsanan Pongpanna. AW-M03 L4/G-04, IN_PROGRESS. Primary Cristian Cuevas, Aitor Cendoya, Daniel Sacasas, Matias Pezo, [Processes 2025 13(9)3003](https://www.mdpi.com/2227-9717/13/9/3003), DOI 10.3390/pr13093003, CC BY 4.0, accessed 2026-12-29; Eq29–30/Table2. This is numerical model result, not field observation.

Copiapó model Table2 12 months sums water37,946 L, energy21,250 kWh ⇒ annual electricity/water 0.560006 kWh/L. The arithmetic mean of printed monthly SEC is 0.583083, matching reported .583; it does not equal accumulated energy/volume. The source printed Eq30 integrates instantaneous energy-rate/water-rate over time, with dimensional/normalization ambiguity; per-month energy/volume ratios differ from all 12 printed SEC values even allowing ±0.5 L/kWh and ±0.0005 SEC nearest rounding. Example November 2423/4043≈.5993 versus .647. Different weighting can cause this; actual simulation code unavailable and do not assert algorithm error.

Source historical price $.264/kWh times printed max .678 gives $.178992/L vs stated range upper $.170. If using total annual energy/total output, electricity-only $.147842/L is derived, not lifecycle or today's price. Zero-water months in other cities have undefined SEC if no water, not zero. Demand, use-specific acceptance, idle energy and real deployment unverified.

Next actual model time-step paired sums and explicit weighting, with off-state treatment and actual local matched observations. [Machine record](aw_m03aq_chile_sec_aggregation_audit.json); `node --test scripts/aw_m03aq_chile_sec_aggregation_audit.test.mjs`.
