import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gc_rice_awd_methane_service_not_water_volume.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ph02.tci-thaijo.org/index.php/eit-researchjournal/article/download/87227/68982/212701#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.control_g_ch4_m2_crop.forEach((c,i)=>{near(1-d.awd_g_ch4_m2_crop[i]/c,d.relative_emission_reduction[i]);near((c-d.awd_g_ch4_m2_crop[i])*1600/1000,d.avoided_kg_ch4_rai_crop[i]);});near(1-d.model_awd_tg_year/d.model_control_tg_year,d.model_reduction);assert.equal(d.actual_awg_l,null);assert.equal(d.actual_water_savings_l,null);assert.equal(d.matched_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
