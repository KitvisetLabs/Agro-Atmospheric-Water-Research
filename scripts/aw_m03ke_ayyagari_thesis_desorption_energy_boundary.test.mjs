import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ke_ayyagari_thesis_desorption_energy_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://drum.lib.umd.edu/bitstreams/3ba09092-4321-4c59-b1b7-a3efb4f5c279/download#page=59");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.solar_incident_kwh[0]/d.desorbed_water_kg[0],d.conditional_incident_kwh_kg[0]);near(d.solar_incident_kwh[1]/d.desorbed_water_kg[1],d.conditional_incident_kwh_kg[1]);near(d.desorbed_water_kg[0]-d.august_absorbed_kg,d.conditional_desorbed_minus_absorbed_kg);assert.equal(d.actual_same_batch_cycle_balance,null);assert.equal(d.actual_wall_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
