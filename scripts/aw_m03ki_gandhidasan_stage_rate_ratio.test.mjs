import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ki_gandhidasan_stage_rate_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pure.kfupm.edu.sa/en/publications/investigation-of-humidity-harvest-as-an-alternative-water-source-/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.desorption_l_m2_day/d.absorption_l_m2_day,d.conditional_stage_ratio);near(d.absorption_l_m2_day-d.desorption_l_m2_day,d.conditional_difference_l_m2_day);assert.equal(d.matched_cycles,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
