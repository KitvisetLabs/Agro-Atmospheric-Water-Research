import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02iu_chetankumar_tec_rate_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ieeexplore.ieee.org/abstract/document/11709220");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_min_ml_h*24/1000,d.conditional_day_min_l);near(d.rate_max_ml_h*24/1000,d.conditional_day_max_l);assert.equal(d.actual_wall_sec,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
