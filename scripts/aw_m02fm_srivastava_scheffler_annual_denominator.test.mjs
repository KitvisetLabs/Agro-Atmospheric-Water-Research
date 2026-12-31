import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fm_srivastava_scheffler_annual_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s13201-018-0883-7");});
test('source arithmetic and negative controls',()=>{near(d.daily_L*d.assumed_days,56.575);near(d.annual_cost_INR/(d.daily_L*d.assumed_days),1454.3/56.575);near(d.annual_cost_INR/(180*d.daily_L),1454.3/27.9);near(d.capital_INR*d.rounded_CRF,1365.24);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
