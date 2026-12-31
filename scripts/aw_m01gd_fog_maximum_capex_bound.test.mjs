import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gd_fog_maximum_capex_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ir.busitema.ac.ug/items/bffd50da-70b9-46f4-8a0e-e278e36c2898");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_L_m2_day*d.synthetic_area_m2*d.synthetic_days,300);near(d.implementation_estimate_UGX/300,1212.3333333333333);assert.equal(d.accepted,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
