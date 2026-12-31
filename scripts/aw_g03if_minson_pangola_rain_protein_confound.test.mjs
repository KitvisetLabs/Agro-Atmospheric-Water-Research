import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03if_minson_pangola_rain_protein_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1079/BJN19670062");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.fertilized_cp_pct[0]-d.baseline_cp_pct[0],3.8);near(d.fertilized_cp_pct[1]-d.baseline_cp_pct[1],3.5);near(d.rain_inch[0]*25.4,12.7);near(d.rain_inch[1]*25.4,17.272);assert.equal(d.actual_irrigation_mm,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
