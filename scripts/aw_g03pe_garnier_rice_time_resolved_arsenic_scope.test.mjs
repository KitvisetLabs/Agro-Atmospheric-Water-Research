import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pe_garnier_rice_time_resolved_arsenic_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/20576285/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.soil_water_peak_gt_ug_l/d.soil_water_initial_lt_ug_l,d.strict_peak_initial_ratio_gt);near(d.soil_water_peak_gt_ug_l/d.control_soil_water_max_ug_l,d.strict_peak_vs_control_max_gt);assert.ok(d.soil_water_peak_gt_ug_l>d.irrigation_as_approx_ug_l);assert.equal(d.actual_grain_as,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
