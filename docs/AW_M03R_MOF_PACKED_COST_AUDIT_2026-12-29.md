# AW-M03R — packed MOF intermediate-scale data, modeled output and cost

Fotia et al. (2026), [Energies 19,4302](https://doi.org/10.3390/en19184302), §§5.2–5.4,6.1–6.3, Tables 2–4; CC BY 4.0. Controlled exchanger study, abstract 130 g sorbent, conclusion approximately 100 g; keep source scope rather than silently adjust. Observed uptake .15→.28 g/g with characteristic time 11→22 min: uptake rises but simple uptake/time proxy falls (.01364→.01273). No actual full-cycle water output from that proxy.

Table 2 theoretical 0.16/0.13/0.12/0.14 kg per kg per hour at four scenarios; highest numeric value is first, while discussion calls last best. Retain both. At nominal 30–70 condition Table 3 reports 0.26 vs Table 2 0.13; inlet/humidity and flow conditions differ between tests, no assertion of equivalent setup. Both tables exclude condensation efficiency. Thermal SEC 2.3–3.9 kWh/L processed-water boundary excludes auxiliaries. If collection share 0.5 at unchanged thermal input, high endpoint doubles to 7.8 kWh/L accepted before auxiliaries (synthetic).

## Economic scope

Scaled 150 kg unit is an extrapolation, intermediate 20 kg under test, historical Italian quotes. Table 4 capital components sum €27,080 vs rounded €28,000, sorbent €4,500 ≈16.6% of component sum. Support price €1600 vs printed 20% of exchanger+pipes (€9180×0.2=€1836), unresolved. 2800 kWh × €0.25 = €700; stated €0.005/L for selected OPEX implies 140,000 L in same unspecified accounting interval. No full heat/cooling supply cost, replacement, water acceptance or demonstrated lifecycle costs; cannot promote that OPEX as LCOW. 

Method: [Paṭṭhāna §§27–31](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) inspires separating conditioning, rate, collection and paid costs. Adverse comparisons and missing denominators revise any material-only ranking. Next independently verify quote and time/volume boundary; local values are unknown, no physical instructions or selection.

[JSON](aw_m03r_mof_packed_cost.json); `node --test scripts/aw_m03r.test.mjs`.
