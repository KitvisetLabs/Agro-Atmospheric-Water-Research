import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dz_ban_thum_rice_stage_dew_supplement_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-G03DZ source identity',()=>{assert.equal(d.id,'AW-G03DZ');assert.equal(d.source,'https://doi.org/10.1016/j.agrformet.2016.09.009');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-G03DZ arithmetic and adverse',()=>{d.rice_model_245_m3_rai_year.forEach((v,i)=>{near(d.rice_model_585_m3_rai_year[i]-v,d.conditional_matched_stage_difference_m3_rai_year[i]);near(100*(d.rice_model_585_m3_rai_year[i]-v)/v,d.conditional_matched_stage_difference_pct[i]);});assert.ok(d.conditional_matched_stage_difference_m3_rai_year[1]<0);assert.equal(d.table9_inclusive_label_overlap_dates[0],'October 24');near(d.prior_Pangola_event_L_rai*d.illustrative_fraction,d.conditional_1pct_L_rai[0]);near(d.reported_drought_supplement_m3_rai_min*1000*d.illustrative_fraction,d.conditional_1pct_L_rai[1]);near(d.reported_245_2048_peak_m3_rai*1000*d.illustrative_fraction,d.conditional_1pct_L_rai[2]);d.conditional_1pct_L_rai.forEach((x,i)=>near(x/d.conditional_dew_all_study_raw_L_m2_night,d.conditional_area_night_equivalents[i]));assert.equal(d.actual_local_crop_deficit,null);assert.equal(d.actual_qualified_AWG_supply,null);assert.equal(d.actual_lcow,null);});
test('AW-G03DZ evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
