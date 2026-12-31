import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fm_john_tec_target_vs_steady_output.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2214785321059460");});
test('source arithmetic and negative controls',()=>{near(d.steady_ml*60/d.steady_min,24);near(d.design_target_L*1000/d.design_target_h,500/3);near(24/(500/3),.144);near(24*12,288);near(24*(12-.5),276);assert.equal(d.local_harvest,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
