import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03sc_ubon_rd10_irrigation_cost_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03SC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ageconsearch.umn.edu/record/281800/files/Climate.pdf#page=147");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(100*(1-d.awd_mm/d.fi_mm),20);assert.equal((d.fi_mm-d.awd_mm)*10000,d.conditional_saved_l_ha);near(d.fi_cost_usd_ha/(d.fi_mm*10),d.conditional_cost_usd_m3[0]);near(d.awd_cost_usd_ha/(d.awd_mm*10),d.conditional_cost_usd_m3[1]);assert.ok(d.conditional_cost_usd_m3[1]>d.conditional_cost_usd_m3[0]);assert.equal(d.local_setpoint,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
