import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03of_broadley_rogers_pangola_aphid_growth_confund.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/14094/1/Vol_104NS_No_4.pdf#page=19");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_uninfested_growth_kg*(1-d.approx_growth_reduction_fraction),d.conditional_infested_growth_kg);near(d.synthetic_uninfested_growth_kg-d.conditional_infested_growth_kg,30);assert.equal(d.actual_water_deficit,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
