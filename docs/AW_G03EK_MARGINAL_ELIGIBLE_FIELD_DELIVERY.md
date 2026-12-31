# AW-G03EK — Marginal eligible field delivery versus gross collection (supplemental)

Research-owner: Kanutsanan Pongpanna | 2026-12-31 ICT | Original synthetic case; not actual crop use or quality.

## Scope and source

[FAO AQUASTAT irrigation requirement](https://www.fao.org/aquastat/en/data-analysis/irrig-water-use/irrig-water-requirement/) distinguishes evapotranspiration, effective rainfall, soil stock change, and added paddy flooding at national estimation scope. That is context, not a daily farm prescription or source for the artificial numbers below. Rights: source citation and original calculations; no third-party dataset redistributed. Extend [AW-M04T chronology](https://github.com/KitvisetLabs/Agro-Atmospheric-Water-Research/blob/d7f8e777c7a29d6519a252e572ddf4b670a41eaa/docs/AW_M04T_STORAGE_CHRONOLOGY_2026-12-29.md), blob b00641e24a453c7aefe459b479ddf4a65c897b13, and [R132 Sam Chuk](AW_G03EJ_PERRET_SAM_CHUK_SUPPLY_SCALE.md). New comparison isolates added service under identical non-AWG baseline rather than merely shifting collection chronology. Conditioning and ledger identities are mathematical method, not empirical causal proof.

Four-day residual demand [0,4,0,4] L, hypothetical eligible AWG inflow [4,0,4,0] L, opening zero, storage cap2L **after** same-day demand, no losses except overflow. Both paired runs hold baseline, capacity, demand and ordering fixed. Daily service=min(demand,opening+inflow), then overflow and closing balance; no late water can fill past shortage. Gross AWG collection=8L and fixed illustrative8 energy units, gross ratio1 unit/L. All machine inflow is assumed eligible for fixture only (not measured quality).

| Baseline L by day | Baseline served L | With AWG served L | Added service L | Added-service energy units/L | Combined overflow L | End stock L |
|---|---:|---:|---:|---:|---:|---:|
| 0,0,0,0 |0|4|4|2|4|0|
| 0,4,0,0 |4|6|2|4|6|0|
| 0,4,0,4 |8|8|0|undefined|6|2|

All cases collect the same machine volume. Marginal service changes because baseline meets some or all demand. Zero marginal delivery is not zero economic value: avoided baseline cost at identical reliability is a separate counterfactual and remains unknown. Terminal stock and avoided withdrawal require subsequent eligible use and cost attribution; never count as current service. Do not infer actual saving, LCOW, potable safety or local delivered water. For Pangola and rice, use independently measured crop-stage demand, effective rainfall, soil water and accepted baseline supply before evaluating marginal AWG service; paddy ponding and percolation separate from Pangola root-zone storage.

## Public hourly data discovery (inputs only, not weather-station research)

[TMD register p5](https://www.tmd.go.th/media/ServicePages/20251120_tmd_127stations.pdf#page=5) rows97–98 verifies Nang Rong hydrometeorological station WMO48436, 14.6309722N 102.7213611E; Satuek/Buriram Airport WMO48437 15.2257500N 103.2480833E. [NOAA GHCNh](https://www.ncei.noaa.gov/products/global-historical-climatology-network-hourly) describes station observations and bulk retrieval. Its linked station list https://www.ncei.noaa.gov/oa/global-historical-climatology-network/hourly/doc/ghcnh-station-list.txt was inaccessible in this check; station ID mapping, period coverage, sampling, flags and hourly rows are unverified. [NASA POWER](https://power.larc.nasa.gov/docs/methodology/) reanalysis/derived gridded meteorology may be sensitivity-only, not local observation; time-zone and interval harmonization required. No paid or private data accessed. Next obtain verified public record rows, check duplicate/missing time stamps and joint T/RH availability, then independently compare to machine trial and crop-stage measurements. No claim that these stations represent a farm.

[JSON](aw_g03ek_marginal_eligible_field_delivery.json) · [Test](../scripts/aw_g03ek_marginal_eligible_field_delivery.test.mjs). `node --test scripts/aw_g03ek_marginal_eligible_field_delivery.test.mjs`.
