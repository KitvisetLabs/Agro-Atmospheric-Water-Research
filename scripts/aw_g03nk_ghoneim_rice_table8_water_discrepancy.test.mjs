import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nk_ghoneim_rice_table8_water_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://jpp.journals.ekb.eg/article_77983_3d6982258a52bffcfccf02b06e967d0d.pdf#page=8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.w1_water_m3_ha-d.w2_water_m3_ha)/d.w1_water_m3_ha*100,d.recomputed_w2_saved_percent);near(d.source_w2_saved_percent-d.recomputed_w2_saved_percent,d.conditional_residual_pp);near((d.w1_water_m3_ha-d.w2_water_m3_ha)*160,d.conditional_w2_saving_l_rai);assert.ok(d.conditional_residual_pp>9);assert.equal(d.table_visual_verified,false);assert.equal(d.actual_local_demand_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
