import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gc_condensate_reuse_competition.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S235248472100038X");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((1+d.cooling_capacity_gain)/(1+d.power_change)-1,d.calculated_EER_gain);assert.ok(Math.abs(d.calculated_EER_gain-d.reported_EER_gain)<.01);near(d.fixture_gross_L-d.fixture_reused_L,d.fixture_residual_L);assert.equal(d.actual_water_balance_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
