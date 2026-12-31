import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ed_kanooni_wheat_crop_deficit_model_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ED");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/ws.2023.217");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++){near(d.dry_normal_applied_scenario_mm[i]/d.dry_normal_irrigation_demand_mm[i],d.conditional_deficit_coverage[i]);near(d.dry_normal_modeled_supp_yield_t_ha[i]-d.dry_normal_modeled_rainfed_yield_t_ha[i],d.conditional_yield_delta_t_ha[i]);near(d.conditional_yield_delta_t_ha[i]*1000/(d.dry_normal_applied_scenario_mm[i]*10),d.conditional_marginal_irrigation_kg_m3[i]);near(d.dry_normal_applied_scenario_mm[i]*1600,d.conditional_supplement_L_rai[i]);}assert.equal(d.actual_rice_pangola_deficit,null);assert.equal(d.actual_delivered_safe_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
