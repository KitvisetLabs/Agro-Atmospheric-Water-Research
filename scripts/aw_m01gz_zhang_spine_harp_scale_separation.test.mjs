import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gz_zhang_spine_harp_scale_separation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S138589472507576X");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1+d.source_single_fiber_increase_pct/100,d.conditional_single_multiplier);near(d.source_system_rate_kg_m2_h*d.synthetic_area_m2,d.conditional_kg_h);assert.equal(d.actual_system_baseline,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
