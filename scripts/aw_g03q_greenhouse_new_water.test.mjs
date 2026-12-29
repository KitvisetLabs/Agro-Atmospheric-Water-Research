import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03q_greenhouse_new_water.json',import.meta.url),'utf8'));
test('release cannot identify net-new source',()=>{const d=read(),v=d.synthetic_external_share.map(x=>x*d.sunny_release_g_g_day);assert(v[0]===0&&v[1]===1.515&&v[2]===3.03);assert(d.first_reported_drip_day===4&&d.trial_days===7&&d.seedlings_per_device===24);assert(d.actual_initial_stock===null&&d.actual_end_stock===null&&d.actual_external_share===null&&d.actual_net_new_water===null);});
test('material-only source cost not machine unit price',()=>{const d=read();assert(d.material_cost_USD_per_unit_approx===2.08);assert(d.actual_local_L===null&&d.actual_quality===null);});
