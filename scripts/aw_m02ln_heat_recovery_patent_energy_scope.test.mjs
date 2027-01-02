import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ln_heat_recovery_patent_energy_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20250319433A1/en");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.no_exchanger_kwh_l-d.exchanger_kwh_l,d.conditional_difference_kwh_l);near(d.conditional_difference_kwh_l/d.no_exchanger_kwh_l,d.conditional_relative_reduction);assert.ok(d.other_case_condensation_c!==d.same_case_condensation_c);assert.ok(d.printed_humidity_g_m3!==d.parenthetical_humidity_g_m3);assert.equal(d.wall_energy_verified,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
