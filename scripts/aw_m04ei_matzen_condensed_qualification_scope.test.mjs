import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ei_matzen_condensed_qualification_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M04EI source scope',()=>{assert.equal(d.id,'AW-M04EI');assert.equal(d.source,'https://doi.org/10.1016/j.ceja.2026.101619');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M04EI arithmetic and adverse',()=>{near(d.conditional_condensed_g_per_device_cycle[0],d.reported_condensed_g_kg_cycle_range[0]*d.synthetic_nominal_sorbent_kg);near(d.conditional_condensed_g_per_device_cycle[1],d.reported_condensed_g_kg_cycle_range[1]*d.synthetic_nominal_sorbent_kg);assert.equal(d.actual_qualified_plant_water_L,null);assert.equal(d.actual_potability,null);});
test('AW-M04EI unresolved acceptance',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
