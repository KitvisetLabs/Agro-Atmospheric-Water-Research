import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ic_shekhar_rice_crop_field_wue_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1474706526000057");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((1-d.reported_awd_water_saving[1])/(1+d.reported_awd_yield_gain[1]),d.conditional_equal_grain_ratio_envelope[0]);near((1-d.reported_awd_water_saving[0])/(1+d.reported_awd_yield_gain[0]),d.conditional_equal_grain_ratio_envelope[1]);for(let i=0;i<2;i++){near(d.reported_crop_wue_kg_ha_mm[i]/10,d.conditional_crop_kg_m3[i]);near(d.reported_field_wue_kg_ha_mm[i]/10,d.conditional_field_kg_m3[i]);assert.ok(d.conditional_crop_kg_m3[i]>d.conditional_field_kg_m3[i]);}});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
