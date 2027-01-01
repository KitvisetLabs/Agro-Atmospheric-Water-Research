import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nj_ayr_pangola_irrigation_n_confound_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/10389/1/Annual%20Reports_QDPI_1973-1974.pdf#page=36");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_yield_upper_kg_ha*d.conditional_area_factor_rai_ha,d.conditional_yield_upper_kg_rai);near(d.source_n_kg_ha_year*d.conditional_area_factor_rai_ha,d.conditional_n_kg_rai_year);assert.equal(d.yield_mass_basis_explicit_in_excerpt,null);assert.equal(d.actual_irrigation_l,null);assert.equal(d.actual_pangola_setpoint,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
