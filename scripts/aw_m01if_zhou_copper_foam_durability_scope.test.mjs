import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01if_zhou_copper_foam_durability_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jcis.2019.11.048");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1+d.enhancement_pct_approx/100,d.conditional_increment_ratio);near(d.enhancement_pct_approx/100,d.conditional_of_baseline_ratio);assert.equal(d.qualified_annual_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
