import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fy_rice_resource_subsidy_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://so06.tci-thaijo.org/index.php/NER/article/download/296409/197408/1412920");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_CF_water_support_THB_rai*1000/d.reference_yield_kg_rai,878.4773060029282);near(d.other_water_support_THB_rai*1000/d.reference_yield_kg_rai,.5563689604685212);near(d.printed_water_support_THB_t[1]-d.printed_water_support_THB_t[0],.01);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
