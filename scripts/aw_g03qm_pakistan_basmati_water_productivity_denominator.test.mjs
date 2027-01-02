import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qm_pakistan_basmati_water_productivity_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://researcherslinks.com/articles/impact-of-water-management-techniques-on-yield-10859");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.cf_mm-d.awd_mm)*1600,d.delta_l_rai);near(100*(d.cf_mm-d.awd_mm)/d.cf_mm,d.water_saving_pct);near(100*(d.awd_wp_kg_m3/d.cf_wp_kg_m3-1),d.baseline_wp_gain_pct);near(100*(1-d.cf_wp_kg_m3/d.awd_wp_kg_m3),d.inverse_fraction_pct);assert.ok(d.baseline_wp_gain_pct>d.reported_wp_gain_pct);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
