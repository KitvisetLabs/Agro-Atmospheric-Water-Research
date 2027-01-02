import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qs_cambodia_rice_irrigation_total_input_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://orbi.uliege.be/bitstream/2268/324839/1/Assessing%20the%20feasibility%20of%20alternate%20wetting%20and%20drying%20%28AWD%29.pdf#page=9");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.cf_irrigation_mm-d.awd_irrigation_mm,d.delta_irrigation_mm);near(d.delta_irrigation_mm*1600,d.delta_l_rai);near(100*d.delta_irrigation_mm/d.cf_irrigation_mm,d.irrigation_saving_pct);near(100*d.delta_irrigation_mm/(d.cf_irrigation_mm+d.matched_rainfall_mm),d.total_saving_pct);assert.equal(d.actual_local_requirement,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
