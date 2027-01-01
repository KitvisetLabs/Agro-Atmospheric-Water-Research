import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02je_hasanuddin_tec_fan_rates.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.unhas.ac.id/id/eprint/25675/index.html");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.double_fan_ml_h/d.single_fan_ml_h,d.double_single_ratio);near(d.with_inlet_ml_h/d.without_inlet_ml_h,d.inlet_no_inlet_ratio);near(d.coastal_max_ml_h*24,d.conditional_coastal_24h_ml);assert.equal(d.matched_energy,null);assert.equal(d.actual_day_ml,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
