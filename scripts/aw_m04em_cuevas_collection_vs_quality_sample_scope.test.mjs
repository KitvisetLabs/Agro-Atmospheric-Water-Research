import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04em_cuevas_collection_vs_quality_sample_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4067/s0717-92002025000300285");});
test('source-scope arithmetic and controls',()=>{near(d.funnels_per_plant*Math.PI*(d.funnel_diameter_cm/200)**2,d.conditional_funnel_area_m2);near(d.funnels_per_plant*d.bottle_capacity_L/d.conditional_funnel_area_m2,d.conditional_capacity_depth_mm);assert.equal(d.actual_crop_quality_assay,null);assert.equal(d.actual_safe_water_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
