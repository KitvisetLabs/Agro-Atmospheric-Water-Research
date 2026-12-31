import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fz_cfd_aerodynamic_not_tank.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0169809520310590");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fixture_upwind_L*d.max_aerodynamic_fraction*d.fixture_impaction*d.fixture_drainage,d.fixture_tank_L);assert.ok(d.fixture_tank_L<d.fixture_upwind_L*d.max_aerodynamic_fraction);assert.equal(d.actual_tank_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
