import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hm_liang_rice_water_productivity_service_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.agwat.2015.10.015");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(1-d.irrigation_savings_pct[i]/100,d.conditional_input_fraction[i]);for(let j=0;j<2;j++)near(d.conditional_input_fraction[i]*(1+d.irrigation_productivity_gain_pct[i][j]/100),d.conditional_yield_proxy[i][j]);}assert.ok(d.conditional_input_fraction[1]<d.conditional_input_fraction[0]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
