import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ki_boling_rice_yield_gap_model_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.njas.2010.05.001");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.modeled_gap_mg_ha-d.modeled_n_gap_mg_ha-d.modeled_water_gap_mg_ha,d.conditional_residual_mg_ha);near(d.modeled_gap_mg_ha*160,d.overall_gap_kg_rai);near(d.modeled_n_gap_mg_ha*160,d.n_gap_kg_rai);near(d.modeled_water_gap_mg_ha*160,d.water_gap_kg_rai);assert.equal(d.actual_deficit_l,null);assert.equal(d.actual_awg_marginal_kg_rai,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
