import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02id_pontious_two_prototype_matching.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02ID");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ieeexplore.ieee.org/document/7489327/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.peltier_ml/d.test_h,5.1);near(d.hx_ml/d.test_h,41.2);near(d.hx_ml/d.peltier_ml,d.ratio);near(d.hx_in_rh_pct-d.peltier_in_rh_pct,d.rh_gap_pp);assert.equal(d.actual_wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
