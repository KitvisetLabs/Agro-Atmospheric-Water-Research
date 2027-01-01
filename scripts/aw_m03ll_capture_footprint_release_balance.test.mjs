import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ll_capture_footprint_release_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20250345745A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fictional_capture_kg,d.fictional_retained_kg+d.fictional_release_kg+d.fictional_loss_kg);near(d.fictional_capture_kg/d.fictional_footprint_m2,d.capture_kg_m2_day);near(d.fictional_condensed_kg/d.fictional_footprint_m2,d.condensed_kg_m2_day);near(d.fictional_condensed_kg/d.fictional_capture_kg,d.conditional_recovery_fraction);assert.ok(d.fictional_condensed_kg<d.fictional_release_kg);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
