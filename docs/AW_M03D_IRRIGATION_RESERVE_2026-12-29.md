# AW-M03D — synthetic irrigation reserve timing and conservation (2026-12-29)

Input `5b39bee787f9e098d76896f78202584e7357b8b5`, AW-M03 & G-03. All credible machines remain candidates; focus on intermittent **new usable water** from passive/active devices and farmer demand, not a storage-only mission. Building on [AW-G03A field-inlet demand](AW_G03A_FARMER_DEMAND_2026-12-29.md) and [AW-M03C cost boundary](AW_M03C_SORBENT_BOUNDARY_2026-12-29.md). **MODEL_ONLY**; no approved storage volume, cost or real water supply.

Cross-repo: KitvisetLabs/Ketskaew-Chulamani-Research [KC R07 reserve fixture](https://github.com/KitvisetLabs/Ketskaew-Chulamani-Research/blob/beb2b924cce023de6c72c076a616ed788e0e087f/02-Design-and-Architecture/pre_feasibility/daily_reserve_fixture.json), immutable head beb2b924cce023de6c72c076a616ed788e0e087f, [PR #2](https://github.com/KitvisetLabs/Ketskaew-Chulamani-Research/pull/2) (review pending), [CI](https://github.com/KitvisetLabs/Ketskaew-Chulamani-Research/actions/runs/52481123810), owner-authorized originals Apache-2.0; no external material imported. Their synthetic conservation distinguishes gross circulation from requested net makeup. This packet uses different original irrigation demand and timing fixtures: **not the same site, need, water-loop, water quality or valid capacity**. Relevant conceptual lens Paṭṭhāna [Paccayaniddesa](https://github.com/suttacentral/bilara-data/blob/995417f177901d74fd036aca3903cb9f1deff02b/root/pli/ms/abhidhamma/patthana/patthana1/patthana1.1_root-pli-ms.json) `28.1,29.1,30.1` specified relations support reflection on distinct enabling conditions, not physical law (edition/source rights [AW-M04A](AW_M04A_ABHIDHAMMA_EVIDENCE_GATE_2026-12-29.md)). No religious claims as evidence.

## Original screen
Initial reserve plus newly generated usable supply plus other independently usable water (no gross recirculation or rainfall double counting), minus supplied demand, losses and overflow = ending reserve. In daily lumped supply-before-demand scenario, fresh inflow can immediately serve demand before storage cap; demand-before-supply can only draw preexisting inventory, then new water enters storage. Both apply explicit hypothetical fraction of initial daily reserve as loss. This brackets sensitivity to **operations timing**, not hydraulics or feasible dispatch, and instantaneous inflow/direct use is a simplified assumption. Record actual subdaily supply/demand, quality, cleaning, leakage and storage residence before any real selection.

Four invented days: daily AWG fresh [20,120,0,20] L, other independently usable [0,0,0,30] L, field-inlet demand 50 each day; 190 L supply and 200 L requested; initial storage zero, assumed loss 5% of start inventory. Compare three hypothetical capacities without ranking prices:
| capacity L | timing | delivered L | unmet L | loss L | overflow L |
|---:|---|---:|---:|---:|---:|
|0|supply_before_demand|120.00|80.00|0.00|70.00|
|0|demand_before_supply|0.00|200.00|0.00|190.00|
|40|supply_before_demand|158.00|42.00|2.00|30.00|
|40|demand_before_supply|57.00|143.00|3.00|90.00|
|100|supply_before_demand|170.00|30.00|4.33|0.00|
|100|demand_before_supply|111.75|88.25|8.25|20.00|

Even with identical four-day total input, timing changes unmet water materially. Capacity alone doesn't guarantee water reliability; no universal sizing or cost. L1 fog/L3 dew variable episodes; L2 sorbent release schedule; L4 direct conditioning duty; L5 material effect on timing unverified; L6 hybrid generation and fresh-supply accounting; L7 timing counterexample falsifies simplistic total-supply sufficiency; L8 field demand, storage quality and loss required. No actual machine daily output or water-quality/LCOW result.

## Handoff
Run `node --test scripts/aw_m03_reserve.test.mjs`; [model](../scripts/aw_m03_reserve.mjs) and [fixtures](../models/aw_m03_reserve_synthetic.json). Six in-memory scenarios conserved mass and demand, unknown capacity blocked; 11 stored tests cover comparisons, null and invalid values. CI pending. Next: independent subdaily field-inlet records, tested quality and sizing, downtime/maintenance, alternate supply and lifecycle costs with appropriate competent review; keep KC circulation separate, avoid duplicate water accounting. No construction, pressure, electrical, chemical or unsafe water-use authorization.
