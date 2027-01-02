import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ln_radiative_cooler_area_mass_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.applthermaleng.2023.120163");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.estimated_mass_ml_g_day*d.loading_g_m2,d.rounded_cross_product_ml_m2_day);near(d.rounded_cross_product_ml_m2_day-d.estimated_area_ml_m2_day,d.cross_residual_ml_m2_day);near(d.prototype_water_g_day/d.unit_density_assumption_g_ml/d.prototype_sorbent_g,d.prototype_conditional_ml_g_day);near(d.prototype_water_g_day/d.unit_density_assumption_g_ml/(d.prototype_cooler_cm2/10000),d.prototype_conditional_ml_m2_day);assert.equal(d.continuous_40_day_test,false);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
