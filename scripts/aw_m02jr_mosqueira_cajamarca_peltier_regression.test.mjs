import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jr_mosqueira_cajamarca_peltier_regression.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://laccei.org/LACCEI2025-Mexico/full-papers/Contribution_1325_final_a.pdf#page=7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.n*d.mean_water_ml,d.conditional_sum_ml);near(d.reported_max_4h_ml/4,1.825);near(d.reported_r**2,.565504);assert.equal(Math.round(d.reported_r**2*1000)/1000,d.reported_r_squared);near(10*d.rh_coef_ml_per_pp,.2);assert.ok(d.methods_interval_min!==d.template_interval_min);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
