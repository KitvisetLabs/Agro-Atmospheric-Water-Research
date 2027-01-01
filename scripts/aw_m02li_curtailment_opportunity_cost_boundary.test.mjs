import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02li_curtailment_opportunity_cost_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20260346192A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.fictional_diverted_kwh*d.fictional_opportunity_usd_kwh[i]+d.fictional_other_kwh*d.fictional_other_usd_kwh,d.conditional_allocated_usd[i]);near(d.conditional_allocated_usd[i]/d.fictional_gross_l,d.conditional_energy_usd_raw_l[i]);}near((d.fictional_diverted_kwh+d.fictional_other_kwh)/d.fictional_gross_l,d.conditional_meter_kwh_l);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
