import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03he_tabbal_rice_water_input_productivity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0378377402000070");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.source_yield_increase_pct.forEach((v,i)=>near(100*((1+v/100)/(1-d.source_water_reduction_pct/100)-1),d.conditional_wp_range_pct[i]));assert.ok(d.conditional_wp_range_pct[0]>d.source_wp_increase_range_pct[0]);assert.ok(d.conditional_wp_range_pct[1]<d.source_wp_increase_range_pct[1]);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
