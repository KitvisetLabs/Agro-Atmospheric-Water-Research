import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gb_condensate_month_weighting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://scholarworks.aub.edu.lb/server/api/core/bitstreams/fa96ddd3-02c0-41ae-b639-9c146558346b/content#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.month_rates_L_h.reduce((a,b)=>a+b,0)/3,d.equal_weight_L_h);assert.notEqual(d.equal_weight_L_h,d.overall_L_h);near(d.overall_L_h*24,d.conditional_24h_L);assert.equal(d.actual_cumulative_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
