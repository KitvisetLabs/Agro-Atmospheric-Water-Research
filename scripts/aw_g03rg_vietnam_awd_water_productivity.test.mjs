import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rg_vietnam_awd_water_productivity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.pertanika.upm.edu.my/resources/files/Pertanika%20PAPERS/JTAS%20Vol.%2047%20%283%29%20Aug.%202024%20%28View%20Full%20Journal%29.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.wp_kg_m3[0]/d.wp_kg_m3[2],d.individual_vs_cf_ratio);near(d.wp_kg_m3[0]/d.wp_kg_m3[1],d.individual_vs_community_ratio);assert.equal(d.matched_water_savings,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
