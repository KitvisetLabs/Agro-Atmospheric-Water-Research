import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qn_martinique_pangola_irrigated_stocking_rainfall.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://uknowledge.uky.edu/igc/1993/session55/18/");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.rainfall_mm_year*d.area_m2_rai,d.conditional_gross_rain_l_rai);near(d.heifers_ha*d.gain_kg_head_year,d.conditional_gain_kg_ha_year);assert.equal(d.conditional_gain_kg_ha_year-d.reported_gain_kg_ha_year,1);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
