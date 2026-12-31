import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03eg_perret_rice_blue_green_cycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1684/agr.2013.0663");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<3;i++){near(d.selected_median_total_m3_ha[i]-d.selected_median_green_m3_ha[i]-d.selected_median_blue_m3_ha[i],d.conditional_closure_residual_m3_ha[i]);near(d.selected_median_blue_m3_ha[i]*160,d.conditional_blue_L_rai[i]);near(d.conditional_blue_L_rai[i]/d.reported_average_cycle_days,d.conditional_blue_mean_L_rai_d[i]);near(d.selected_median_blue_m3_ha[i]/d.selected_median_total_m3_ha[i],d.conditional_blue_share[i]);}assert.equal(d.actual_metered_Thai_irrigation_L,null);assert.equal(d.actual_crops_awg_deficit_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
