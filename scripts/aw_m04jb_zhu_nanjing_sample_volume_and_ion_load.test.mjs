import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jb_zhu_nanjing_sample_volume_and_ion_load.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciengine.com/cfs/files/pdfs/view/1000-6923/C29EA9DCD35241F489213DFA27027521.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const sums=[0,1,2].map(i=>d.stage_ml_by_group.reduce((s,r)=>s+(r[i]??0),0));sums.forEach((v,i)=>near(v,d.stage_total_ml[i]));near(sums.reduce((a,b)=>a+b,0),245.1);assert.equal(d.stage_ml_by_group.flat().filter(v=>v===null).length,4);near(d.stage_ml_by_group[2][2]/1000*d.group3_small_tic_mg_l,d.conditional_group3_small_ion_mg);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
