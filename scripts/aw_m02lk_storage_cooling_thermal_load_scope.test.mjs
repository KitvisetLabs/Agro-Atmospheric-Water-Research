import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lk_storage_cooling_thermal_load_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US12246283B2/en");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.source_domestic_tank_l*d.synthetic_density_kg_l*d.synthetic_heat_capacity_kj_kg_k*d.synthetic_delta_k,d.synthetic_sensible_kj);near(d.synthetic_sensible_kj/3600,d.synthetic_sensible_kwh_thermal);assert.equal(d.synthetic_wall_electric_kwh,null);assert.equal(d.source_measured_tank_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
