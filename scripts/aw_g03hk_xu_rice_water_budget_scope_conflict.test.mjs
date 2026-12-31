import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hk_xu_rice_water_budget_scope_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/fes3.206");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.fawd15_total_input_m3_ha/d.cf_total_input_m3_ha,d.conditional_input_reduction);near(d.cf_p45_grain_t_ha*1000/d.cf_total_input_m3_ha,d.conditional_productivity_kg_m3[0]);near(d.fawd15_p45_grain_t_ha*1000/d.fawd15_total_input_m3_ha,d.conditional_productivity_kg_m3[1]);assert.equal(d.cf_total_input_m3_ha-d.reported_precip_m3_ha,d.conditional_irr_residual_m3_ha[0]);assert.equal(d.fawd15_total_input_m3_ha-d.reported_precip_m3_ha,d.conditional_irr_residual_m3_ha[1]);assert.ok(d.conditional_irr_residual_m3_ha[1]<0);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
