import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lf_prior_art_priming_inventory_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20100212335A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_prior_art_priming_l+d.fictional_new_condensate_l,d.fictional_combined_l);near(d.fictional_new_condensate_l/d.fictional_combined_l,d.atmospheric_fraction);near(d.fictional_energy_kwh/d.fictional_combined_l,d.gross_mixed_kwh_l);near(d.fictional_energy_kwh/d.fictional_new_condensate_l,d.condensate_kwh_l);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
