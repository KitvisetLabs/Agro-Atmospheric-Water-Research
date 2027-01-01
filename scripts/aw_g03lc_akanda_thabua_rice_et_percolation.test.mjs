import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lc_akanda_thabua_rice_et_percolation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jce-ieb.org/doc_file/ce280203.pdf#page=1");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.et_mm_d.forEach((v,i)=>{near(v+d.seep_perc_mm_d[i],d.sum_outer_mm_d[i]);near(d.sum_outer_mm_d[i]*1600,d.conditional_l_rai_d[i]);});assert.equal(d.actual_irrigation,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
