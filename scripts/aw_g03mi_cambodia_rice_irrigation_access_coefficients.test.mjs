import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mi_cambodia_rice_irrigation_access_coefficients.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://people.anu.edu.au/budy.resosudarmo/2021to2025/Reso_Kim_2024.pdf#page=10");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.rdc_yield_coef_t_ha-d.rlp_yield_coef_t_ha,d.conditional_yield_coef_gap_t_ha);near(d.rdc_revenue_coef_million_khr_ha-d.rlp_revenue_coef_million_khr_ha,.591);assert.equal(d.survey_households,251);assert.equal(d.water_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
