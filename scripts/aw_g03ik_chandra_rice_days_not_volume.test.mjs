import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ik_chandra_rice_days_not_volume.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1111/1467-8489.70080");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.stream_n.reduce((a,b)=>a+b,0),810);near(d.stream_days.reduce((s,v,i)=>s+v*d.stream_n[i],0)/810,(6.17*155+14.74*267+7.053*388)/810);assert.ok(d.n_days!==d.n_yield);assert.equal(d.actual_water_volume,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
