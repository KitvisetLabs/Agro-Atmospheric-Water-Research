import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ko_smith_wind_battery_energy_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US4433552A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_direct_kwh+d.synthetic_storage_input_kwh,d.synthetic_generation_kwh);near(d.synthetic_direct_kwh+d.synthetic_storage_input_kwh*d.synthetic_storage_fraction,d.conditional_usable_kwh);near(d.synthetic_generation_kwh-d.conditional_usable_kwh,d.conditional_loss_kwh);assert.equal(d.actual_wind_generation,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
