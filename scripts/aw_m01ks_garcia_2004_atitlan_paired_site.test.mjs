import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ks_garcia_2004_atitlan_paired_site.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.researchgate.net/publication/242207370_Guatemala_Fog_Collection_Project_2004");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.same_location_site5_2_l_m2_day-d.same_location_site5_1_l_m2_day,d.conditional_difference_l_m2_day);near(d.same_location_site5_2_l_m2_day/d.same_location_site5_1_l_m2_day,d.conditional_ratio);assert.equal(d.collectors-d.sites,1);assert.equal(d.actual_orientation_causal_effect,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
