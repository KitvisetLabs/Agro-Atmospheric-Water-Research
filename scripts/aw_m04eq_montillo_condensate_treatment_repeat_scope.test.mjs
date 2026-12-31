import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04eq_montillo_condensate_treatment_repeat_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1088/1755-1315/1524/1/012016");});
test('source-scope arithmetic and controls',()=>{near(d.study_plants_per_group*d.study_groups*d.study_months,d.conditional_plant_month_slots);near(10**d.reported_max_soil_pH_diff,d.conditional_hydrogen_activity_ratio);assert.equal(d.actual_water_assay,null);assert.equal(d.actual_independent_outcome_n,null);assert.equal(d.actual_crop_clearance,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
