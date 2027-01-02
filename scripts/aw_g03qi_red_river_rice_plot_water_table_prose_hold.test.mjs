import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qi_red_river_rice_plot_water_table_prose_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://tapchi.vnua.edu.vn/wp-content/uploads/old/2462010-bai%2017.pdf#page=10");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.cf_m3_ha-d.awd_m3_ha,d.conditional_saved_m3_ha);near(d.conditional_saved_m3_ha/d.cf_m3_ha,d.conditional_saved_fraction);near(d.conditional_saved_m3_ha/10,d.conditional_saved_l_m2);near(d.cf_yield_kg_ha/d.cf_m3_ha,d.cf_ratio_of_means);assert.ok(d.cf_wp_table!==d.cf_wp_prose);assert.equal(d.actual_operational_setpoint,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
