import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01iu_kariper_pp_surface_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nature.com/articles/s41545-021-00117-2.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.pure_pp_tension_mn_m-d.one_pct_tension_mn_m,d.delta_mn_m);near(d.delta_mn_m/d.pure_pp_tension_mn_m*100,d.relative_reduction_pct);assert.equal(d.actual_tank_rate,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
