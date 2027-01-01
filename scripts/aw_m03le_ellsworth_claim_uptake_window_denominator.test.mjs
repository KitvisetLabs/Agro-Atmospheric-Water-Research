import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03le_ellsworth_claim_uptake_window_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20110232485A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.claim_first_hour_weight_fraction[i]*d.conditional_dry_sheet_kg,d.conditional_1h_uptake_kg[i]);near(d.claim_ten_hour_weight_fraction[i]*d.conditional_dry_sheet_kg,d.conditional_10h_uptake_kg[i]);}assert.ok(d.conditional_10h_uptake_kg[1]<d.conditional_10h_uptake_kg[1]+d.conditional_1h_uptake_kg[1]);assert.equal(d.actual_recovery_kg,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
