import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ir_middleton_crop_cut_frequency_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/Abstracts/Vol_15_1981/Abs_16_03_82_pp112_117.html");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.period_weeks/d.cut_intervals_weeks[0],16);assert.equal(d.period_weeks/d.cut_intervals_weeks[1],8);assert.equal(d.period_weeks/d.cut_intervals_weeks[2],4);assert.equal(d.period_weeks*d.periods,96);assert.equal(d.actual_cuts,null);assert.equal(d.metered_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
