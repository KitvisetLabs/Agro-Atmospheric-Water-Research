import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01j_biomulch_capture.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('mass gain, retention and crop effects are not the same water metric',()=>{
const x=read(),r=x.reported,d=x.derived;
near(r.outdoor_capture_mass_gain_g_m2_approx/1000,d.mass_equivalent_L_m2_approx);
near(r.soil_lab_loss_bare_kg_m2-r.soil_lab_loss_covered_kg_m2,d.soil_loss_difference_kg_m2);
near(1-r.soil_lab_loss_covered_kg_m2/r.soil_lab_loss_bare_kg_m2,d.soil_loss_reduction_fraction);
assert(r.caption_n_per_day!==r.methods_simultaneous_n);
assert(r.external_irrigation_mL_per_plant_per_event>0);
for(const s of x.synthetic_balance)near(s.atmospheric_gain+s.evaporation_avoided,s.delta);
assert(new Set(x.synthetic_balance.map(s=>s.atmospheric_gain)).size===3 && new Set(x.synthetic_balance.map(s=>s.delta)).size===1);
assert(x.actual_field_atmospheric_contribution===null&&x.actual_dispensed_usable_water===null&&x.actual_LCOW===null&&x.actual_pangola_yield===null);
});
