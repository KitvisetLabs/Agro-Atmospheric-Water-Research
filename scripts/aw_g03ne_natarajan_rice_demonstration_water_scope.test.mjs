import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ne_natarajan_rice_demonstration_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.9734/jeai/2025/v47i13244");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_irrigation_mm[0]*d.l_per_rai_mm,d.converted_irrigation_l_rai[0]);near(d.reported_irrigation_mm[1]*d.l_per_rai_mm,d.converted_irrigation_l_rai[1]);near(d.reported_highest_yield_awdi_kg_ha/d.reported_conventional_yield_kg_ha-1,d.conditional_yield_ratio_change);assert.equal(d.paired_year_plot_data,null);assert.equal(d.actual_awg_increment_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
