import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hw_li_tio2_pattern_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsanm.4c06054");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.optimized_mg_cm2_h*.01,6.091);near(d.optimized_mg_cm2_h/d.fold_uniform,108.767857142857);assert.equal(d.field_flux,null);assert.equal(d.tio2_leaching,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
