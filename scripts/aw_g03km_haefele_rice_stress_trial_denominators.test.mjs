import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03km_haefele_rice_stress_trial_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2005.12.003");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.substantial_stress_trials/d.rainfed_trials,d.stress_fraction);near(d.pk_significant/d.pk_observations,d.pk_fraction);near(d.annual_mean_rain_mm*1600,d.conditional_annual_rain_l_rai);assert.equal(d.actual_crop_deficit_l,null);assert.equal(d.actual_awg_effect,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
