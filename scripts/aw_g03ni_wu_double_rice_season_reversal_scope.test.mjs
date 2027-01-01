import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ni_wu_double_rice_season_reversal_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1371/journal.pone.0189280");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.irrigation_fds_mm[i]-d.irrigation_cf_mm[i],d.early_late_fds_minus_cf_mm[i]);near(d.early_late_fds_minus_cf_mm.reduce((a,b)=>a+b,0),d.conditional_sum_mm);near(d.conditional_sum_mm*d.l_per_rai_mm,d.conditional_sum_l_rai);near(d.grain_fds_kg_ha.reduce((a,b)=>a+b,0)-d.grain_cf_kg_ha.reduce((a,b)=>a+b,0),d.conditional_sum_grain_delta_kg_ha);assert.equal(d.actual_local_crop_demand_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
