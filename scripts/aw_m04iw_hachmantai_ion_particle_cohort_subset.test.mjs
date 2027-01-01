import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04iw_hachmantai_ion_particle_cohort_subset.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jstage.jst.go.jp/article/ijsmer1993/9/1-2/9_1-2_28/_pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.particle_n.reduce((a,b)=>a+b),d.particle_total);near(d.ionic_n.reduce((a,b)=>a+b),d.ionic_total);near(10**(d.ph[3]-d.ph[1]),d.ratio_h_activity_II_IV);assert.equal(d.potable,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
