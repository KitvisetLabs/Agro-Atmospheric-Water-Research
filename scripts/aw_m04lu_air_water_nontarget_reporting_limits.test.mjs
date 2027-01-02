import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lu_air_water_nontarget_reporting_limits.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s43832-025-00332-9");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.max_air_aggregate_mg_m3*1000,d.max_air_aggregate_ug_m3);near(d.water_general_reporting_ug_l/1000,d.water_general_reporting_mg_l);assert.ok(d.semi_volatile_ug_l<d.water_general_reporting_ug_l);assert.equal(d.transfer_fraction,null);assert.equal(d.full_safety_test,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
