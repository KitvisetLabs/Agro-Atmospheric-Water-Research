import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jb_wang_pangola_topdress_timing.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://uknowledge.uky.edu/igc/1989/session4b/29/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.field_years,2);near(d.illustrative_delay_days[1]-d.illustrative_delay_days[0],d.illustrative_difference_days);assert.equal(d.measured_water_mm,null);assert.equal(d.measured_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
