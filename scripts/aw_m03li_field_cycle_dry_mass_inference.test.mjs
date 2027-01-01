import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03li_field_cycle_dry_mass_inference.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20240344303A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.first_day_liquid_g/d.reported_capture_fraction,d.conditional_capture_g);near(d.conditional_capture_g/d.first_day_uptake_kg_kg,d.conditional_dry_g);assert.equal(2+6,d.reported_dates_days);assert.equal(30-13+1+7,d.calendar_span_days);assert.ok(d.calendar_span_days>d.reported_dates_days);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
