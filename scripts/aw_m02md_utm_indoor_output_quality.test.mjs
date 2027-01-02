import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02md_utm_indoor_output_quality.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://myfirstthesis.c23434.net/resources/Procedia-Sept-2019.pdf#page=240");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.mean_ml_h*24/1000,d.conditional_continuous_l_day);near(1000/d.conditional_continuous_l_day,d.illustrative_units_for_one_m3_day);assert.equal(Math.ceil(d.illustrative_units_for_one_m3_day),3473);assert.equal(d.flagged_parameter_names.length,2);assert.equal(d.matched_wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
