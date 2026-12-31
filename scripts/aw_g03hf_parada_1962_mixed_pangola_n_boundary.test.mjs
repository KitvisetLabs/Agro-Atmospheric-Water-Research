import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hf_parada_1962_mixed_pangola_n_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/10378/1/QDAS_Annual%20Report_1962-1963.pdf#page=16");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_liveweight_gain_lb_ac[1]-d.source_liveweight_gain_lb_ac[0],d.conditional_difference_lb_ac);near(100*d.conditional_difference_lb_ac/d.source_liveweight_gain_lb_ac[0],d.conditional_increase_pct);d.source_liveweight_gain_lb_ac.forEach((v,i)=>near(v/d.source_days,d.conditional_gain_lb_ac_day[i]));assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
