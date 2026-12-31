import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gv_nguyen_wave_bump_layer_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pmc.ncbi.nlm.nih.gov/articles/PMC11547937/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(100*(d.double_g_cm2_h/d.single_g_cm2_h-1),d.computed_increase_pct);assert.ok(Math.abs(d.computed_increase_pct-d.source_approx_increase_pct)>1);near(d.double_g_cm2_h*d.area_cm2,d.conditional_double_g_h);assert.equal(d.actual_field,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
