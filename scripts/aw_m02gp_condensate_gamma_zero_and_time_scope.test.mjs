import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gp_condensate_gamma_zero_and_time_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s13201-026-02874-2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.mean_l_h*d.observed_hours,d.conditional_total_l);near(d.mean_l_h/d.room_m2,d.normalized_l_m2_h);near(d.zero_replacement_l*d.synthetic_zero_hours,d.synthetic_artificial_l);assert.ok(d.pseudo_r2<.1);assert.equal(d.actual_total_l,null);assert.equal(d.actual_negative_count,null);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
