import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gm_rice_shallow_groundwater_water_saving_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://research.wur.nl/en/publications/effect-of-water-saving-irrigation-on-rice-yield-and-water-use-in-/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.combined_baseline_mm.forEach((v,i)=>near(v*1.6,d.synthetic_combined_baseline_m3_rai[i]));d.synthetic_combined_baseline_m3_rai.forEach((v,i)=>near(v*d.combined_relative_reduction[i],d.synthetic_cross_endpoint_reduction_m3_rai[i]));assert.ok(d.irrigation_relative_reduction[0]>d.combined_relative_reduction[1]);assert.equal(d.actual_matched_site_savings,null);assert.equal(d.actual_awg_delivered_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
