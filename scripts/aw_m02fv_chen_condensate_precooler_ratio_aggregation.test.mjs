import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fv_chen_condensate_precooler_ratio_aggregation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.egyr.2024.10.007");});
test('source arithmetic and negative controls',()=>{near((1+d.reported_cooling_gain_pct/100)/(1-d.reported_power_decrease_pct/100),d.conditional_ratio_of_averages);near(100*(d.conditional_ratio_of_averages-1),d.conditional_EER_gain_pct);assert.notEqual(d.conditional_EER_gain_pct,d.reported_EER_improvement_pct);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
