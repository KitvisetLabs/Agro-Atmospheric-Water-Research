import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ii_zhu_asymmetric_fiber_area_and_reference.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01II");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.cej.2021.128944");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.peak_g_cm2_s*36000,d.converted_kg_m2_h);near(d.converted_kg_m2_h/d.reported_enhancement_times,d.conditional_reference_kg_m2_h);assert.equal(d.area_kind,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
