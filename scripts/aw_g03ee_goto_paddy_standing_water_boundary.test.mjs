import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ee_goto_paddy_standing_water_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s10333-007-0100-z");});
test('source-scope arithmetic and controls',()=>{near(d.potential_annual_evaporation_mm-d.observed_annual_precip_mm,d.conditional_annual_difference_mm);near(d.conditional_annual_difference_mm*1600,d.conditional_annual_difference_L_rai);near(d.study_effective_precip_standing_water_upper_mm*1600,d.conditional_upper_volume_L_rai);near(d.pangola_historical_event_L_rai/1600,d.conditional_pangola_event_mm);near(d.synthetic_1mm_target_kg/d.synthetic_released_kg_per_kg_sorbent,d.synthetic_sorbent_equivalents_kg);assert.equal(d.actual_crop_deficit_L,null);assert.equal(d.actual_field_water_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
