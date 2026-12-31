import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ih_bryan_pangola_rainfed_factorial.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1071/EA9650433");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.nitrogen_lb_ac_year.length*d.cut_weeks.length*d.cut_height_in.length,18);near(d.max_dm_lb_ac_year*.45359237/.40468564224/1000,23.537874280083578);assert.equal(d.irrigation_available,false);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
