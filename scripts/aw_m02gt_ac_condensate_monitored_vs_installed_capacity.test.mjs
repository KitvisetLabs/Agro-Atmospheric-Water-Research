import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gt_ac_condensate_monitored_vs_installed_capacity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.ifmg.edu.br/items/5b101cb7-8121-4d2e-8549-905c3186839c/full");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.monitored_l_h/d.total_estimated_l_h,d.monitored_over_estimated);near(d.total_estimated_l_h/(d.total_installed_btu_h/1000),d.estimate_per_1000_btu_h);near(8*d.monitored_l_h,d.synthetic_8h_monitored_l);near(8*d.total_estimated_l_h,d.synthetic_8h_estimated_l);assert.equal(d.actual_annual_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
