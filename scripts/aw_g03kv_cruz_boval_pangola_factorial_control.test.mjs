import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kv_cruz_boval_pangola_factorial_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://uknowledge.uky.edu/igc/19/6/1/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.regrowth_days.length*d.nitrogen_levels*d.water_levels,d.conditional_combinations);near(d.conditional_pet_mm_day*1600,d.conditional_pet_l_rai_day);assert.equal(d.actual_pangola_awg_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
