import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04go_cini_cloud_quality_section_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0169-8095(01)00139-9");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.tic_ueq_l[1]/d.tic_ueq_l[0],d.ratio);near(10**(d.abstract_ph[1]-d.abstract_ph[0]),d.hydrogen_activity_ratios[0]);near(10**(d.conclusion_ph[1]-d.conclusion_ph[0]),d.hydrogen_activity_ratios[1]);assert.equal(d.body_so4_no3_ueq_l[0],d.conclusion_so4_no3_ueq_l[1]);assert.ok(d.abstract_ph[0]!==d.conclusion_ph[0]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
