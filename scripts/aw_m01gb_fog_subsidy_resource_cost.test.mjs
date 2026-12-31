import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gb_fog_subsidy_resource_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://squ.elsevierpure.com/en/publications/assessment-of-fog-water-collection-on-the-eastern-escarpment-of-e/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.fixture_capex+d.fixture_operating)/d.fixture_eligible_L,d.fixture_resource_cost_per_L);near((d.fixture_capex+d.fixture_operating-d.fixture_subsidy)/d.fixture_eligible_L,d.fixture_user_cost_per_L);assert.ok(d.fixture_user_cost_per_L<d.fixture_resource_cost_per_L);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
