import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02g_pcm_boundary.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('reported five examples and dimensional storage audit',()=>{
 const x=read(),r=x.reported,d=x.derived, xs=r.xiamen_collected_L_kg_day;
 near(xs.reduce((s,v)=>s+v,0)/xs.length,d.xiamen_mean);
 near((xs.reduce((s,v)=>s+v,0)+r.harbin_collected_L_kg_day)/(xs.length+1),d.all_five_reported_examples_mean);
 near(d.all_five_reported_examples_mean,r.reported_aggregate_L_kg_day);
 near(r.thermal_storage_J_g/3600,d.thermal_storage_kWh_kg);
 near(r.modeled_arid_LCOW_can_exceed_USD_L/r.modeled_humid_LCOW_USD_L[1],d.arid_example_to_humid_upper_screen);
 assert(r.dark_simulation_min===60&&r.extreme_condition_control_final_release_marginally_higher===true);
 assert(r.filtered_regions_excluded===true&&x.actual_local_LCOW===null);
 assert(x.actual_local_night_output===null&&x.actual_full_energy_boundary===null&&x.actual_long_term_lifetime===null&&x.actual_local_quality===null);
});
