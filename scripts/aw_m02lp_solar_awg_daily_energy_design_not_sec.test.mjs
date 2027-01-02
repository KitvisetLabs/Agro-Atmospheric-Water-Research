import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lp_solar_awg_daily_energy_design_not_sec.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.unhas.ac.id/id/eprint/46979/2/D021191040_skripsi_28-02-2024%20bab1-2.pdf#page=5");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.hydrocarbon_daily_wh-d.tec_daily_wh,d.conditional_delta_wh);near(d.conditional_delta_wh/d.hydrocarbon_daily_wh,d.conditional_tec_reduction);assert.equal(d.matched_water_l,null);assert.equal(d.actual_sec,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
