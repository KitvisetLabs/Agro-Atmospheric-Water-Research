import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lq_tec_three_hour_metered_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://research.nu.edu.kz/ru/publications/experimental-testing-and-evaluation-of-parameters-on-the-extracti/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.power_w_avg*d.hours/1000,d.conditional_energy_kwh);near(d.conditional_energy_kwh/(d.water_ml_approx/1000),d.conditional_sec_kwh_l);near(d.source_sec_kwh_kl/1000,d.conditional_sec_kwh_l);assert.equal(d.actual_treatment_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
