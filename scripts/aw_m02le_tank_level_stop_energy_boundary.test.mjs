import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02le_tank_level_stop_energy_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20230338892A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.running_hours+d.standby_hours,d.fictional_hours);near(d.running_hours*d.run_kW,d.run_kwh);near(d.standby_hours*d.standby_kW,d.standby_kwh);near(d.run_kwh+d.standby_kwh,d.wall_proxy_kwh);near(d.wall_proxy_kwh/d.fictional_collected_l,d.wall_proxy_kwh_l);near(d.run_kwh/d.fictional_collected_l,d.run_only_kwh_l);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
