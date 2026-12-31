import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fc_tomaszkiewicz_dew_wetted_area_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M03FC source identity',()=>{assert.equal(d.id,'AW-M03FC');assert.equal(d.source,'https://doi.org/10.1016/j.agrformet.2016.09.009');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M03FC arithmetic and adverse',()=>{d.reported_emitter_diameter_m.forEach((v,i)=>{near(Math.PI*v*v/4,d.conditional_uniform_wetted_area_m2[i]);near(d.reported_mean_sample_L_m2*d.reported_condenser_area_m2/d.conditional_uniform_wetted_area_m2[i],d.conditional_uniform_depth_mm[i]);near(d.conditional_uniform_depth_mm[i]*d.conditional_uniform_wetted_area_m2[i],d.reported_mean_sample_L_m2)});near(d.conditional_uniform_depth_mm[1]/d.conditional_uniform_depth_mm[0],d.conditional_depth_ratio);assert.equal(d.actual_root_retained_water,null);});
test('AW-M03FC evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
