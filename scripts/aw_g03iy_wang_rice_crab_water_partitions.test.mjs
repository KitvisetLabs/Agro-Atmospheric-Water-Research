import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03iy_wang_rice_crab_water_partitions.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0378377426005858");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.rice_reduction[0],.753);near(1-d.rice_reduction[1],.74);near((d.rice_reduction[0]+d.crab_reduction[0])/2,.3035);near((d.rice_reduction[1]+d.crab_reduction[1])/2,.315);assert.equal(d.baseline_rice_fraction,null);assert.equal(d.local_AWG_supply,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
