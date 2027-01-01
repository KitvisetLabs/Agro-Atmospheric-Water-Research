import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lm_sorbent_heat_and_condensation_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US12115488B1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_sorbent_enthalpy_kj_mol*d.source_mol_kg,d.conditional_release_heat_kj_kg);near(d.source_condensation_kj_mol*d.source_mol_kg,d.conditional_condensation_kj_kg);near(d.source_solar_kwh_m2_day*3600,d.conditional_solar_kj_m2_day);near(d.conditional_solar_kj_m2_day/d.conditional_release_heat_kj_kg,d.conditional_ideal_kg_m2_day);assert.ok(d.conditional_condensation_kj_kg<d.conditional_release_heat_kj_kg);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
