import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mf_armendariz_peak_scale_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dspace.udla.edu.ec/handle/33000/2262");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.max_prototype3_ml_day/1000,3.2);near(d.example_area_m2*d.example_l_m2_day,d.conditional_example_l_day);assert.equal(d.actual_scaled_water_l,null);assert.equal(d.peak_collector_area_m2,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
