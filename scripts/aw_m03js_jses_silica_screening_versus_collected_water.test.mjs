import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03js_jses_silica_screening_versus_collected_water.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.24632/jsesc.2025.0_71");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.exposure_h+d.regeneration_h,d.total_cycle_h);near(d.exposure_h*d.test_period_days,d.conditional_exposure_h);near(d.regeneration_h*d.test_period_days,d.conditional_regeneration_h);near(d.exposure_h/d.regeneration_h,3);assert.equal(d.actual_condensate_l,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
