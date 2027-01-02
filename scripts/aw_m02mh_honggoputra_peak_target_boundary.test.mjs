import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mh_honggoputra_peak_target_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://surabaya-memory.petra.ac.id/digital/view/47487");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.max_test_ml/d.test_hours,d.conditional_peak_ml_h);near(d.conditional_peak_ml_h*24/1000,d.conditional_peak_l_day);near(d.conditional_peak_l_day/d.target_l_day,d.conditional_target_fraction);assert.equal(d.actual_sustained_output,null);assert.equal(d.matched_wall_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
