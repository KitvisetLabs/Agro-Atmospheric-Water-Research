import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lk_ku_rice_catch_can_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dna.kps.ku.ac.th/en/research/articles/drought-tolerant-rice-thailand");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(Math.PI*(d.catch_can_diameter_cm/2)**2,d.conditional_opening_cm2);near(d.example_catch_ml/d.conditional_opening_cm2*10,d.conditional_depth_mm);near(d.conditional_depth_mm*1600,d.conditional_field_equivalent_l_rai);assert.equal(d.actual_field_depth_mm,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
