import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03je_yang_ratoon_crop_stage_irrigation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2025.110077");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1-d.main_irrigation_reduction,.239);near(1-d.ratoon_irrigation_reduction,.154);near((2-d.main_irrigation_reduction-d.ratoon_irrigation_reduction)/2,.1965);near(d.highlight_reduction-d.conclusion_reduction,.005);assert.equal(d.matched_total_water,null);assert.equal(d.AWG_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
