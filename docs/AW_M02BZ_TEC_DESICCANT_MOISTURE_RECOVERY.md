# AW-M02BZ — TEC desiccant captured moisture versus recovered liquid

Research owner: Kanutsanan Pongpanna. IN_PROGRESS. Shubham Shrivastava, Gokul Chandrasekaran, Mona Rafat et al. (2026), [primary source](https://doi.org/10.1002/jtse.70013), accessed 2026-12-30. Wiley/ASME primary abstract, exact license subtype unverified; numerical facts and independent calculations only.

Shrivastava et al. report experimental 120g loading, 20g adsorbed moisture and 4.5mL recovered, bed peak65°C. Approximate water density1g/mL yields captured0.1667g/g, collected0.0375g/g and recovery22.5%; 15.5g remains unreconciled, not assumed vapor loss (could remain in bed, elsewhere or uncertainty). Reported efficiency improvement8% over constant-flow operation is a distinct metric, not absolute energy or delivered-water gain. Actual electrical energy, duration and quality omitted from accessible abstract. Do not scale an isolated run to daily harvest.

Conditional mathematical comparisons and empirical measurement boundaries; no doctrine as physical proof. Input `docs/aw_m02bz_tec_desiccant_moisture_recovery.json`. Reproduce `node --test scripts/aw_m02bz_tec_desiccant_moisture_recovery.test.mjs`. Tests validate arithmetic, not field performance. Next: Obtain full matched cycle mass/energy balance and repeated delivered quality before comparing TEC to passive or compressor.
