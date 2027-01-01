import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ja_nguyen_energy_row_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.54644/jte.2024.1429");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.components_kwh.reduce((a,b)=>a+b,0),d.recomputed_kwh);near(d.reported_kwh-d.recomputed_kwh,d.positive_residual_kwh);near(d.recomputed_kwh*d.load_fraction,d.recomputed_load_kwh);near(d.reported_kwh*d.load_fraction,d.reported_load_kwh);near(d.reported_load_kwh/d.abstract_l_h,d.conditional_abstract_sec);near(d.reported_load_kwh/d.table3_l_h,d.conditional_table3_sec);assert.equal(d.matched_measured_sec,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
