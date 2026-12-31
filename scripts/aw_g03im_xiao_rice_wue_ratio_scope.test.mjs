import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03im_xiao_rice_wue_ratio_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2025.110035");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((1+d.ii_yield_gain)/(1+d.ii_wue_gain),1.0561/1.0776);near((1+d.awd_yield_gain)/(1+d.awd_wue_gain),1.1207/1.1227);near(1/(1+d.ii_wue_gain),1/1.0776);near(1/(1+d.awd_wue_gain),1/1.1227);assert.equal(d.actual_irrigation_volume,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
