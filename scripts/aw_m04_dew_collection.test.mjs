import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01k_dew_collection.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('source short-window gravity collection versus pinned condensation',()=>{
const x=read(),r=x.reported_SRC,d=x.derived;
near(r.low_night_collected_mL/1000/r.area_m2,d.src_low_L_m2_period);
near(r.low_night_collected_mL/r.area_m2/r.hours,d.src_low_g_m2_h);
near(r.partially_open_collected_g_m2_night/(1+r.reported_gain_over_open_fraction),d.src_partial_conditional_open_g_m2_night);
assert(r.closed_coldest_but_low_output===true);
assert(r.pinned_non_slippery_gravity_collection.includes('wipe'));
assert(r.abstract_high_RH_rate_g_m2_h>d.src_low_g_m2_h);
});
test('reported field bulk properties counterexample and actual quality hold',()=>{
const x=read(),r=x.reported_material;
near(r.pmma_dew_mm_day/r.aluminum_dew_mm_day,x.derived.pmma_to_Al_ratio);
assert(r.excluding_oxidized_iron_R2_range[0]>r.correlation_R2_range[1]);
assert(x.actual_local_quality===null&&x.actual_local_usable_water===null&&x.actual_LCOW===null&&x.actual_full_footprint===null);
});
