import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lx_its_cfd_power_energy_unit_ambiguity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.its.ac.id/96946/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.simulated_rate_ml_h*d.simulation_hours/1000,d.conditional_modeled_l);near(8.9*d.simulation_hours/d.conditional_modeled_l,d.conditional_if_kw_continuous_sec);near(8.9/d.conditional_modeled_l,d.conditional_if_kwh_total_sec);near(d.conditional_if_kw_continuous_sec/d.conditional_if_kwh_total_sec,d.simulation_hours);assert.equal(d.measured_water_l,null);assert.equal(d.wall_energy_kwh,null);assert.equal(d.unit_hold,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
