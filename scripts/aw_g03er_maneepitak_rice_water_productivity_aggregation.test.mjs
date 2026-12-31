import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03er_maneepitak_rice_water_productivity_aggregation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ER");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0378377418305857");});
test('source arithmetic and negative controls',()=>{near((1+d.grain_yield_gain[0])/(1-d.total_water_input_reduction[0]),1.15/.81);near((1+d.grain_yield_gain[1])/(1-d.total_water_input_reduction[1]),1.07/.61);assert.notEqual(1+d.source_TWP_gain[0],1.15/.81);assert.equal(d.water_regimes*d.straw_treatments,6);assert.equal(d.local_qualified_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
