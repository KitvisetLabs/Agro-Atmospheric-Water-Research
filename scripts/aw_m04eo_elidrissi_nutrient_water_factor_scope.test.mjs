import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04eo_elidrissi_nutrient_water_factor_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.cej.2025.171587");});
test('source-scope arithmetic and controls',()=>{near(d.study_maize_survival_treatment_days/d.study_maize_survival_control_days,d.conditional_survival_ratio);near(d.study_maize_survival_treatment_days-d.study_maize_survival_control_days,d.conditional_survival_delta_days);near(d.synthetic_baseline_retained_kg*(1+d.reported_relative_soil_retention_gain),d.synthetic_retained_kg);near(d.synthetic_baseline_biomass_kg*(1+d.reported_relative_biomass_gain),d.synthetic_biomass_kg);assert.equal(d.actual_isolated_water_effect,null);assert.equal(d.actual_leached_ions,null);assert.equal(d.actual_crop_clearance,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
