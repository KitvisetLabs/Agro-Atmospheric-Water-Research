import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gd_condensate_interval_sum.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.iosrjournals.org/iosr-jmce/papers/vol18-issue3/Series-2/B1803021319.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.measured_mL.reduce((a,b)=>a+b,0),d.measured_sum_mL);assert.equal(d.theoretical_mL.reduce((a,b)=>a+b,0),d.theoretical_sum_mL);near(d.measured_sum_mL/1000/(d.measured_mL.length*d.duration_per_interval_min/60),1.7425);assert.equal(d.actual_daily_meter_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
