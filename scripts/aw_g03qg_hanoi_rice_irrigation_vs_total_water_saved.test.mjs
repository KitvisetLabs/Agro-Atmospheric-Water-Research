import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qg_hanoi_rice_irrigation_vs_total_water_saved.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ukdr.uplb.edu.ph/journal-articles/4478/");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.wp_awd/d.wp_cf,d.conditional_wp_awd_ratio);near(d.wp_ss/d.wp_cf,d.conditional_wp_ss_ratio);assert.ok(d.awd_total_saved_percent[0]!==d.awd_irrigation_saved_percent[0]);assert.equal(d.local_water_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
