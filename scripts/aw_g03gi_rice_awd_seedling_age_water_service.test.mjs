import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gi_rice_awd_seedling_age_water_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s10333-014-0423-5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.reduction_range.forEach((x,i)=>near(d.synthetic_baseline_m3*(1-x),d.synthetic_remaining_m3[i]));assert.ok(d.synthetic_remaining_m3[0]>d.synthetic_remaining_m3[1]);assert.ok(d.older_seedling_days>d.highest_yield_seedling_days);assert.equal(d.actual_irrigation_only_saving,null);assert.equal(d.actual_qualified_awg_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
