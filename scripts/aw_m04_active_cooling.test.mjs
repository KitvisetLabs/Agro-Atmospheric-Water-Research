import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01i_active_cooling.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('source pair range and mean comparisons, no causality inferred',()=>{
const x=read();
for(const r of x.rows){
  near(r.compression_mean_mL_h/r.tec_mean_mL_h,r.mean_output_ratio);
  near(r.tec_mean_SEC_kWh_L/r.compression_mean_SEC_kWh_L,r.mean_SEC_ratio);
  assert(r.compression_min_mL_h>r.tec_max_mL_h);
  assert(r.compression_max_SEC_kWh_L<r.tec_min_SEC_kWh_L);
}
assert(x.table_tec_min_mean_mL_h!==x.reported_abstract_tec_min_mean_mL_h);
assert(x.rows[1].rh_percent<x.rows[0].rh_percent && x.rows[1].compression_mean_SEC_kWh_L<x.rows[0].compression_mean_SEC_kWh_L);
assert(x.actual_paired_raw_trials===null);
});
test('high RH device checks and evidence hold',()=>{
const x=read(),h=x.tec_high_rh;
near(h.maximum_mL_h/h.power_W,x.derived_high_rh.yield_L_kWh);
near(h.power_W/h.maximum_mL_h,x.derived_high_rh.SEC_kWh_L);
near(h.power_W*24/1000,h.reported_kWh_day,.001);
near(h.maximum_mL_h/h.other_paired_mL_h-1,x.derived_high_rh.matched_pair_rate_gain);
assert(h.power_W>h.highlight_power_below_W);
assert(x.actual_local_usable_water===null&&x.actual_LCOW===null&&x.actual_local_rank===null);
});
