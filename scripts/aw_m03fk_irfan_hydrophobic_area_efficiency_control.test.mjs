import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fk_irfan_hydrophobic_area_efficiency_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.24036/vomek.v7i2.843");});
test('source-scope arithmetic and controls',()=>{near(d.reported_output_mL_h-d.reported_output_increment_mL_h,d.conditional_comparator_mL_h);near(d.reported_output_increment_mL_h/d.conditional_comparator_mL_h,d.conditional_output_relative_gain);near(d.reported_efficiency_percent-d.reported_efficiency_improvement_percent_ambiguous,d.conditional_comparator_eff_if_pp);near(d.reported_efficiency_percent/(1+d.reported_efficiency_improvement_percent_ambiguous/100),d.conditional_comparator_eff_if_relative);near(d.reported_output_mL_h/(d.reported_surface_area_cm2/10000),d.synthetic_area_normalized_mL_h_m2);assert.equal(d.actual_effective_device_area_m2,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
