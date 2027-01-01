import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ig_moore_low_lwc_sampling_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1352231003010847");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.low_lwc_threshold_g_m3*1000,d.threshold_mg_m3);near(1000/d.low_lwc_threshold_g_m3,d.conditional_air_m3_per_kg_at_threshold);assert.equal(d.sampling_stage_hours/d.sampling_caltech_hours,2);assert.equal(d.actual_tank_recovery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
