import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gh_salt_mass_concentration_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0960148199000683");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fixture_salt_kg/d.fixture_weak_mass_fraction-d.fixture_salt_kg/d.fixture_strong_mass_fraction,d.fixture_absorbed_kg);near(d.fixture_absorbed_kg*d.fixture_released_fraction*d.fixture_collected_fraction,d.fixture_collected_kg);assert.ok(d.fixture_collected_kg<d.fixture_absorbed_kg);assert.equal(d.actual_cycle_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
