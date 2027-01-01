import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lg_coproduct_export_energy_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20160317945A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fictional_awg_consumption_kwh+d.fictional_other_kwh+d.fictional_export_kwh,d.fictional_generation_kwh);near(d.fictional_awg_consumption_kwh/d.fictional_raw_l,d.direct_machine_kwh_l);near(d.fictional_generation_kwh/d.fictional_raw_l,d.gross_generation_kwh_l);near((d.fictional_generation_kwh-d.fictional_export_kwh)/d.fictional_raw_l,d.after_export_kwh_l);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
