import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ku_dearborn_2024_auxiliary_energy_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US12054923B1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_baseline_kwh/d.synthetic_baseline_water_l,d.synthetic_baseline_kwh_l);near((d.synthetic_new_base_kwh+d.synthetic_auxiliary_kwh)/d.synthetic_new_raw_l,d.synthetic_new_kwh_l);near((d.synthetic_new_base_kwh+d.synthetic_auxiliary_kwh)/d.synthetic_baseline_kwh_l,d.synthetic_break_even_water_l);assert.ok(d.synthetic_new_kwh_l>d.synthetic_baseline_kwh_l);assert.equal(d.actual_acoustic_gain,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
