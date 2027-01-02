import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lu_its_cooling_thesis_scale_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.its.ac.id/69189/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.experimental_ml_h*24/1000,d.conditional_24h_l);near(d.source_reported_background_l_day/d.planned_people,d.conditional_background_l_person_day);assert.equal(d.actual_matched_scale,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
