import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ex_matzen_electric_solar_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M02EX source scope',()=>{assert.equal(d.id,'AW-M02EX');assert.equal(d.source,'https://doi.org/10.1016/j.ceja.2026.101619');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M02EX arithmetic and adverse',()=>{near(d.reported_electric_Wh_L_range[0]/1000,d.conditional_electric_kWh_L_range[0]);near(d.reported_electric_Wh_L_range[1]/1000,d.conditional_electric_kWh_L_range[1]);near(1/d.reported_solar_L_kWh_range[1],d.conditional_solar_kWh_L_range[0]);near(1/d.reported_solar_L_kWh_range[0],d.conditional_solar_kWh_L_range[1]);assert.equal(d.paired_cycle_full_energy,null);assert.equal(d.actual_lcow,null);});
test('AW-M02EX unresolved acceptance',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
