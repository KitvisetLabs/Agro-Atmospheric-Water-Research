import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fj_srivastava_reflector_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.solener.2018.03.089");});
test('source arithmetic and negative controls',()=>{d.daily_peak_ml.forEach((v,i)=>{near(v/(d.regen_min[i]/60),d.conditional_regen_ml_h[i]);near(v/d.reflector_m2,d.conditional_reflector_ml_m2_day[i]);});assert.equal(d.annual_cost_denominator,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
