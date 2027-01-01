import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lf_santos_pangola_reference_et.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1590/S0100-69162008000100012");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.eto_mm_day*1600,d.conditional_l_rai_day);near(d.eto_mm_accum*1600,d.conditional_accum_l_rai);near((d.class_a_mm_day-d.eto_mm_day)/d.eto_mm_day*100,d.class_a_diff_pct);assert.equal(d.full_sample_days-d.reduced_sample_days,4);assert.equal(d.actual_crop_irrigation,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
