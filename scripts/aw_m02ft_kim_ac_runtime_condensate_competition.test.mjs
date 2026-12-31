import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ft_kim_ac_runtime_condensate_competition.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.energy.2023.128335");});
test('source arithmetic and negative controls',()=>{near(1/(1+d.reported_COP_improvement_pct/100),d.conditional_equal_cooling_energy_ratio);near(1-d.conditional_equal_cooling_energy_ratio,d.conditional_saving_fraction);assert.ok(d.operation_constraint_RH_pct>d.nominal_RH_pct);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
