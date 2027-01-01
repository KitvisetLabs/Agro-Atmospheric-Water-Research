import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ku_conrad_regenerable_desiccant_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US6251172B1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_water_loaded_kg-d.synthetic_retained_kg,d.synthetic_vapor_released_kg);near(d.synthetic_vapor_released_kg-d.synthetic_condensate_kg,d.synthetic_uncollected_kg);near(d.synthetic_condensate_kg/d.synthetic_water_loaded_kg,d.synthetic_capture_fraction);near(d.synthetic_condensate_kg/d.synthetic_vapor_released_kg,.8);assert.equal(d.actual_yield,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
