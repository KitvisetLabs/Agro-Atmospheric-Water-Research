import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lh_closed_coolant_loop_meter_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20230235540A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fictional_chiller_kwh+d.fictional_loop_pump_kwh+d.fictional_other_kwh,d.conditional_total_kwh);near(d.fictional_chiller_kwh/d.fictional_condensate_l,d.chiller_only_kwh_l);near(d.conditional_total_kwh/d.fictional_condensate_l,d.whole_boundary_kwh_l);assert.ok(d.fictional_coolant_circulated_l>d.fictional_condensate_l);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
