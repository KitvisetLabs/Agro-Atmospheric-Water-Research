import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lc_wamstad_2020_sorption_accounting_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/EP2501461B1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_released_water_kg-d.synthetic_collected_water_kg,d.synthetic_uncollected_water_kg);near(d.synthetic_collected_water_kg/d.synthetic_released_water_kg,d.synthetic_collection_fraction);assert.ok(d.synthetic_thermal_input_kwh!==d.synthetic_electric_input_kwh);assert.equal(d.actual_sorbent_heat,null);assert.equal(d.actual_total_metered_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
