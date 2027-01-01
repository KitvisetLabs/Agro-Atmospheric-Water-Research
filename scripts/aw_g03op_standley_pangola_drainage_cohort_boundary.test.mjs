import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03op_standley_pangola_drainage_cohort_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/14119/1/Vol_103NS_No_5.pdf#page=26");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.initial_sites-d.remaining_sites,d.omitted_sites);near(d.remaining_sites/d.initial_sites,d.retention_fraction);near(d.initial_properties-d.omitted_properties,d.remaining_properties);assert.equal(d.pangola_specific_sample_count,null);assert.equal(d.actual_drainage_volume,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
