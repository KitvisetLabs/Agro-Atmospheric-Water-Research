import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hs_icar2024_rice_field_total_water_productivity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iiwm.res.in/iiwmad/images/document/public-IIWM-AR-2024.pdf#page=52");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<4;i++)near(d.grain_kg_ha[i]/(d.water_er_plus_ir_mm[i]*10),d.derived_kg_m3[i]);near(1-d.water_er_plus_ir_mm[1]/d.water_er_plus_ir_mm[0],d.conditional_awd_water_reduction);near(1-d.grain_kg_ha[1]/d.grain_kg_ha[0],d.conditional_awd_yield_reduction);assert.ok(d.derived_kg_m3[1]<d.derived_kg_m3[0]);assert.ok(d.printed_wp[2]>d.derived_kg_m3[2]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
