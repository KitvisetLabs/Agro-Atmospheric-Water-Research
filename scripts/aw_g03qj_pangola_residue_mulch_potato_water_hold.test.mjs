import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qj_pangola_residue_mulch_potato_water_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.kjssf.org/articles/article/0rew/");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.pangola_mulch_yield_kg_ha/d.film_yield_kg_ha-1,d.conditional_gain_vs_film);near(d.pangola_mulch_yield_kg_ha/d.control_yield_kg_ha-1,d.conditional_gain_vs_control);near(d.control_temp_c-d.pangola_temp_c,d.conditional_temp_delta_c);assert.equal(d.crop,'potato');assert.equal(d.actual_irrigation_saved_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
