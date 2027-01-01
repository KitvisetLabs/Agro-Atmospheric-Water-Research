import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lg_chanthaburi_rice_awd_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.atlantis-press.com/article/125957654.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.cf_m3_ha*1000/d.cf_kg_ha,d.ratio_means_l_kg[0]);near(d.awd10_m3_ha*1000/d.awd10_kg_ha,d.ratio_means_l_kg[1]);near(d.awd20_m3_ha*1000/d.awd20_kg_ha,d.ratio_means_l_kg[2]);near((d.cf_m3_ha-d.awd10_m3_ha)*160,d.water_difference_l_rai);near(d.awd10_kg_ha/d.cf_kg_ha,d.yield_ratio);near((d.cf_m3_ha-d.awd10_m3_ha)/d.cf_m3_ha,d.water_saving);near((d.cf_kg_ha-d.awd20_kg_ha)/d.cf_kg_ha,d.awd20_yield_decline);assert.equal(d.aw_qualified_delivery,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
