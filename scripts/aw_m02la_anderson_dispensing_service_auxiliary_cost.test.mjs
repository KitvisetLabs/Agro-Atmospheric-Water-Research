import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02la_anderson_dispensing_service_auxiliary_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US7272947B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_harvest_kwh/d.synthetic_l,d.conditional_harvest_only_kwh_l);near((d.synthetic_harvest_kwh+d.synthetic_dispense_conditioning_kwh+d.synthetic_quality_kwh)/d.synthetic_l,d.conditional_service_kwh_l);assert.ok(d.conditional_service_kwh_l>d.conditional_harvest_only_kwh_l);assert.equal(d.actual_wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
