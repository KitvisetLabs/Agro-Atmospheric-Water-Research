import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pa_hsu_2012_rice_grain_concentration_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/22094052/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_grain_as_upper_bound_mg_kg*d.synthetic_grain_sample_mass_kg*1000,d.conditional_sample_as_upper_bound_ug);near(d.source_water_comparator_ug_l*d.conditional_water_volume_l,d.conditional_water_comparator_mass_ug);assert.equal(d.actual_intake,null);assert.equal(d.actual_rice_food_safety,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
