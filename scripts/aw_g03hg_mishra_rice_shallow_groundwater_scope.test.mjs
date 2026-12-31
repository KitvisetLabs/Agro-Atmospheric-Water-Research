import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hg_mishra_rice_shallow_groundwater_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/037837749090045Z");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.source_crop_yield_q_ha.forEach((v,i)=>near(v*100,d.conditional_yield_kg_ha[i]));d.source_wue_kg_ha_mm.forEach((v,i)=>near(v/10,d.conditional_wue_kg_m3[i]));near(d.synthetic_medium_groundwater_mm*(1+d.source_groundwater_rel_increase_pct/100),d.synthetic_shallow_groundwater_mm);assert.equal(d.actual_awg_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
