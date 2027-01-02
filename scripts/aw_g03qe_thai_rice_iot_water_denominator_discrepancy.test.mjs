import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qe_thai_rice_iot_water_denominator_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2077-0472/16/11/1235");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.table_conventional_water_m3_ha-d.table_iot_water_m3_ha,d.table_conditional_difference);near(d.table_conditional_difference/d.table_conventional_water_m3_ha,d.table_conditional_reduction);near(d.table_conventional_yield_kg_ha/d.table_conventional_water_m3_ha,d.conditional_ratio_of_means[0]);near(d.table_iot_yield_kg_ha/d.table_iot_water_m3_ha,d.conditional_ratio_of_means[1]);assert.ok(d.abstract_iot_water_m3_ha!==d.table_iot_water_m3_ha);assert.equal(d.matched_raw_data,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
