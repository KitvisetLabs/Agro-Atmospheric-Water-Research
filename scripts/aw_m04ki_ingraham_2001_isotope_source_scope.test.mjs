import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ki_ingraham_2001_isotope_source_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/wp-content/uploads/2023/07/i-Ingraham-2001-The-hydrologic-origin.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_jan3_delta_d_permil-8*d.source_jan3_delta_o18_permil,d.conditional_jan3_d_excess_permil);near(d.source_jan13_delta_d_permil-8*d.source_jan13_delta_o18_permil,d.conditional_jan13_d_excess_permil);near(d.conditional_jan13_d_excess_permil-d.conditional_jan3_d_excess_permil,1.6);assert.equal(d.actual_water_source_fraction,null);assert.equal(d.suau_original_lab_record,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
