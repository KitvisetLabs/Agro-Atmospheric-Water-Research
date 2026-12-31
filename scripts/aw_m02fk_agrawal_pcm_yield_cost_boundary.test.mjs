import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fk_agrawal_pcm_yield_cost_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.solmat.2024.112764");});
test('source arithmetic and negative controls',()=>{near(d.peak_L_day/d.collector_m2,d.conditional_L_m2_day);near(d.peak_L_day/d.silica_kg,d.conditional_L_kg_day);near(d.peak_L_day*d.nominal_USD_L,d.conditional_day_USD);assert.equal(d.payback_months,2*12+1);assert.equal(d.energy_payback_months,4*12+7);near(d.nominal_USD_L/d.synthetic_qualified_fraction,d.synthetic_qualified_USD_L);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
