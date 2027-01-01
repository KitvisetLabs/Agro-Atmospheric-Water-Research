import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ii_wang_island_sorbent_device_cycle.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03II");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.rser.2021.110802");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.collected_kg_cycle/d.sorbent_kg,d.output_mass_per_sorbent_cycle);near(d.collected_kg_cycle/24,d.conditional_kg_per_cycle_hour);assert.equal(d.actual_cycle_hours,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
