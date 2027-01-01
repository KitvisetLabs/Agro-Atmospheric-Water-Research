import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kp_ehrlich_dual_cooling_energy_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US4255937A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_dehumidification_kwh+d.synthetic_refrigeration_kwh+d.synthetic_treatment_kwh,d.synthetic_total_kwh);near(d.synthetic_total_kwh/d.synthetic_raw_l,d.synthetic_kwh_per_raw_l);near(d.synthetic_dehumidification_kwh/d.synthetic_raw_l,d.synthetic_dehumid_only);assert.equal(d.measured_energy,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
