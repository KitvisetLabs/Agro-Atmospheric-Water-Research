import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qk_bukidnon_rice_productivity_inverse_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://js.cmu.edu.ph/dev/uploads/Determination_of_Water_Requirement_for_Alternate_Wetting_and_Dring_Irrigation_Method_of_Lowland_Rice_in_Bukidnon.pdf#page=8");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.cf_water_ha_mm-d.awd_water_ha_mm)/d.cf_water_ha_mm,d.conditional_volume_reduction);near(d.reported_awd_wp/d.reported_cf_wp-1,d.conditional_wp_gain);near(1-d.reported_cf_wp/d.reported_awd_wp,d.conditional_inverse_water_reduction);assert.ok(Math.abs(d.conditional_inverse_water_reduction-.64)>.2);assert.equal(d.actual_local_demand,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
