import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ef_homma_rice_heading_drought_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2003.08.010");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++){near(d.historical_reference_precip_mm-d.reported_precipitation_mm[i],d.conditional_reference_difference_mm[i]);near(d.conditional_reference_difference_mm[i]*1600,d.conditional_reference_difference_L_rai[i]);near(d.reported_precipitation_mm[i]/d.historical_reference_precip_mm,d.conditional_normal_fraction[i]);}near(d.synthetic_1mm_target_L/d.source_wheel_max_day_L,d.synthetic_source_day_equivalents);assert.equal(d.actual_deficit_L,null);assert.equal(d.actual_Thai_awg_field_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
