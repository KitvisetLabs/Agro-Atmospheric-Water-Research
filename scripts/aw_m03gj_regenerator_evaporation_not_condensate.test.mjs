import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gj_regenerator_evaporation_not_condensate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.energy.2011.05.002");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const salt=d.initial_solution_kg*d.initial_fraction;near(salt,.6);near(salt/d.reported_max_final_fraction,1.2);near((d.initial_solution_kg-salt/d.reported_max_final_fraction)/d.test_hours,.16);assert.equal(d.accepted,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
