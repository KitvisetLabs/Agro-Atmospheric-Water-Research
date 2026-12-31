import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gg_rice_stubble_awd_water_productivity_aggregation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tandfonline.com/doi/pdf/10.1080/00380768.2019.1579615#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.S1_water_m3_ha[1]/d.S1_water_m3_ha[0],d.water_reduction[0]);near(1-d.S2_water_m3_ha[1]/d.S2_water_m3_ha[0],d.water_reduction[1]);const w=[...d.S1_water_m3_ha,...d.S2_water_m3_ha];d.grain_Mg_ha.forEach((v,i)=>near(v*1000/w[i],d.ratio_of_treatment_means_kg_m3[i]));assert.ok(Math.abs(d.reported_productivity_kg_m3[0]-d.ratio_of_treatment_means_kg_m3[0])>.1);assert.equal(d.actual_irrigation_only_reduction,null);assert.equal(d.actual_awg_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
