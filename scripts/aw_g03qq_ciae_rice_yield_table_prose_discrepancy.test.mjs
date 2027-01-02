import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qq_ciae_rice_yield_table_prose_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2624-7402/6/4/270");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.awd_yield_t_ha*1000/d.awd_total_wp_kg_ha_mm,d.conditional_awd_total_mm);near(d.control_table_yield_t_ha*1000/d.control_total_wp_kg_ha_mm,d.conditional_control_table_mm);near(d.control_prose_yield_t_ha*1000/d.control_total_wp_kg_ha_mm,d.conditional_control_prose_mm);near(100*(1-d.conditional_awd_total_mm/d.conditional_control_table_mm),d.conditional_water_saved_pct[0]);near(100*(1-d.conditional_awd_total_mm/d.conditional_control_prose_mm),d.conditional_water_saved_pct[1]);assert.equal(d.actual_plot_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
