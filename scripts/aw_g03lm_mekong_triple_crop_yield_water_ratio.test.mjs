import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lm_mekong_triple_crop_yield_water_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/00380768.2021.1929463");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1+d.yield_relative_increase,d.conditional_yield_normalized);near(1-d.irrigation_relative_reduction,d.conditional_irrigation_normalized);near(d.conditional_yield_normalized/d.conditional_irrigation_normalized,d.conditional_productivity_ratio);assert.equal(d.actual_l_kg,null);assert.equal(d.local_awg_delivery,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
