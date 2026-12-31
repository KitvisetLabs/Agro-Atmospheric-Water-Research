import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ge_rice_biochar_awd_total_water_cost_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tandfonline.com/doi/pdf/10.1080/00380768.2019.1706431#page=9");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.symbolic_total_baseline_m3*(1-d.total_water_reduction),d.symbolic_total_reduced_m3);near(d.reported_electricity_thb_h/d.reported_pump_m3_h,d.conditional_thb_m3);assert.ok(!d.water_per_grain_reductions.includes(d.total_water_reduction));assert.equal(d.actual_irrigation_reduction_m3,null);assert.equal(d.actual_awg_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
