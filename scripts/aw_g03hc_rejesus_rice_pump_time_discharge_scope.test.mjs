import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hc_rejesus_rice_pump_time_discharge_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0306919210001405");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_baseline_h*(1-d.source_time_reduction_fraction),d.synthetic_awd_h);near(d.synthetic_baseline_h*d.synthetic_baseline_l_h,d.synthetic_baseline_l);d.synthetic_awd_l_h.forEach((v,i)=>{near(v*d.synthetic_awd_h,d.synthetic_awd_l[i]);near(d.synthetic_awd_l[i]-d.synthetic_baseline_l,d.synthetic_changes_l[i])});assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
