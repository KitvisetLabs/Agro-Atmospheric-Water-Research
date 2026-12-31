import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03eh_byam_pangola_soil_deficit_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2134/agronj1975.00021962006700030021x");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<3;i++){near(d.study_deficit_cm[i]/d.study_soil_depth_cm,d.conditional_vwc_deficit_fraction[i]);near(d.study_deficit_cm[i]*10*1600,d.conditional_recharge_L_rai[i]);near(d.conditional_recharge_L_rai[i]/d.source_thai_preliminary_AWG_L_day,d.synthetic_source_day_equivalents[i]);}near(d.study_reported_dry_max_deficit_cm*10*1600,d.conditional_dry_max_recharge_L_rai);assert.notEqual(d.study_deficit_cm[2],d.study_reported_dry_max_deficit_cm);assert.equal(d.actual_Thai_deficit,null);assert.equal(d.actual_field_delivery_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
