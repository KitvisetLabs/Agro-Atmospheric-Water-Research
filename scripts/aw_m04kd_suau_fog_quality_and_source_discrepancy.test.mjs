import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kd_suau_fog_quality_and_source_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04KD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jmest.org/wp-content/uploads/JMESTN42350944.pdf#page=5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lead_mg_l*1000,d.lead_ug_l);near(d.arsenic_mg_l*1000,d.arsenic_ug_l);near(d.reported_results_rate_l_m2_day-d.reported_methods_rate_l_m2_day,d.rate_difference);assert.equal(d.matched_sample_verified,null);assert.ok(d.burkard_visual_retry.includes('Access denied'))});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
