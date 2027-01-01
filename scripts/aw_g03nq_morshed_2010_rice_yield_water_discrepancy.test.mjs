import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nq_morshed_2010_rice_yield_water_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://saulibrary.edu.bd/daatj/public/uploads/BAU201001_02-IWM_5.pdf#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.control_grain_t_ha-d.comparison_grain_t_ha)/d.control_grain_t_ha*100,d.computed_reduction_pct);assert.ok(Math.abs(d.computed_reduction_pct-d.indexed_reduction_pct)>3);near((d.control_water_cm-d.comparison_water_cm)/d.control_water_cm*100,d.computed_water_saving_pct);near((d.control_water_cm-d.comparison_water_cm)*10*1600,d.conditional_water_delta_l_rai);near(d.comparison_grain_t_ha*1000/d.comparison_water_cm,d.recomputed_wue_kg_ha_cm);assert.equal(d.actual_crop_demand,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
