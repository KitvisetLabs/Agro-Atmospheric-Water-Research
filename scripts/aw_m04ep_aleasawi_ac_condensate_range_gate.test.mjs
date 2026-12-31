import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ep_aleasawi_ac_condensate_range_gate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.24996/ijs.2026.67.8.7");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++)near(d.reported_volume_range_L[i]/d.study_sample_window_h,d.conditional_window_rate_L_h[i]);near(d.reported_Pb_mg_L[1]/d.reported_Pb_mg_L[0],d.conditional_range_ratios[0]);near(d.reported_Fe_mg_L[1]/d.reported_Fe_mg_L[0],d.conditional_range_ratios[1]);assert.ok(d.reported_p_values.every(v=>v>d.test_alpha));assert.equal(d.actual_paired_extrema,null);assert.equal(d.actual_safe_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
