import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kz_otanicar_condenser_auxiliary_energy_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02KZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US12151195B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_compressor_kwh/d.synthetic_raw_l,d.synthetic_component_kwh_l);near((d.synthetic_compressor_kwh+d.synthetic_fans_kwh)/(d.synthetic_raw_l-d.synthetic_rejected_l),d.synthetic_full_boundary_eligible_kwh_l);assert.ok(d.synthetic_full_boundary_eligible_kwh_l>d.synthetic_component_kwh_l);assert.equal(d.actual_wall_energy_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
