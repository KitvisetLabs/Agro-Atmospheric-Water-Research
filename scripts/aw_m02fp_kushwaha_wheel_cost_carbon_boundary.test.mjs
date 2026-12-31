import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fp_kushwaha_wheel_cost_carbon_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2214714424006093");});
test('source arithmetic and negative controls',()=>{near(d.day_yield_L*d.estimated_USD_L,2.52);near(d.reported_credit_USD/d.modeled_lifetime_CO2_t,197.8/13.64);near(2.52/5.25,.48);assert.equal(d.actual_credit_USD,null);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
