import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hf_bamisaye_condensate_cumulative_peak_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.9734/CJAST/2019/46188");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.collection_l/d.period_months,d.conditional_mean_l_month);near(d.collection_l/d.reported_peak_l_h,d.conditional_hours_lower_bound);near(d.r_squared[1]-d.r_squared[0],d.increment[0]);near(d.r_squared[2]-d.r_squared[1],d.increment[1]);assert.ok(d.increment[1]<d.increment[0]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
