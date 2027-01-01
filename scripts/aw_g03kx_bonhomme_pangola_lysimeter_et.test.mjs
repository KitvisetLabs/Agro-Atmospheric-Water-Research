import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kx_bonhomme_pangola_lysimeter_et.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ageconsearch.umn.edu/nanna/record/263610/files/11_30.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.lysimeters*d.area_each_m2,d.combined_area_m2);near(d.apr_sep_et_daily_mm_min*1600,d.conditional_l_rai_day_min);near(d.apr_sep_et_daily_mm_max*1600,d.conditional_l_rai_day_max);near(d.apr_sep_et_daily_mm_min*d.combined_area_m2,d.conditional_l_all_lysimeters_day_min);near(d.apr_sep_et_daily_mm_max*d.combined_area_m2,d.conditional_l_all_lysimeters_day_max);assert.equal(d.actual_irrigation_need,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
