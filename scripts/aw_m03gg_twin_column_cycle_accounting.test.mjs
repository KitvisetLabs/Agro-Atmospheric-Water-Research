import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gg_twin_column_cycle_accounting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S096014810300020X");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.concept_window_h/d.fixture_cycle_h,d.fixture_phases_per_window);assert.equal(d.fixture_phases_per_window/2,d.fixture_completed_cycles_per_column);near(d.reported_columns*d.fixture_completed_cycles_per_column*d.fixture_kg_per_completed_column_cycle,d.fixture_total_kg);assert.equal(d.actual_collected_kg,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
