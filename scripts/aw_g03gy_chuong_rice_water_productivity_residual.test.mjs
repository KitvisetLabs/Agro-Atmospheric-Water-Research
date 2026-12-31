import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gy_chuong_rice_water_productivity_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositori.uin-alauddin.ac.id/23788/1/Proceeding%20Book%20of%20AASIC7-1.pdf#page=219");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.source_grain_t_ha.forEach((v,i)=>near(v*1000/d.source_total_water_cm[i],d.recomputed_total_kg_ha_cm[i]));assert.ok(d.recomputed_total_kg_ha_cm[0]!==d.source_wue_kg_ha_cm[0]);near(100*(1-d.source_total_water_cm[3]/d.source_total_water_cm[0]),d.nt4_saving_total_pct);assert.ok(d.source_abstract_application_cm!==d.source_methods_application_cm);assert.equal(d.actual_matched_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
