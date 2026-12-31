import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hh_ayr_pangola_milk_stocking_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/14086/1/Vol_105NS_No_3.pdf#page=30");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.source_milk_l_ha.forEach((v,i)=>near(v/d.source_milk_l_cow[i],d.conditional_stocking_from_ratios[i]));d.conditional_stocking_from_ratios.forEach((v,i)=>assert.ok(Math.abs(v-d.source_stocking_cows_ha[i<2?0:1])<.01));assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
