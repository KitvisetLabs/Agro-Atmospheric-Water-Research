import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lg_eplee_graybill_shared_fan_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20070028769A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_unique_fan_energy_kwh.reduce((a,b)=>a+b,0),d.synthetic_correct_total_kwh);near(d.synthetic_correct_total_kwh+d.synthetic_unique_fan_energy_kwh[1],d.synthetic_double_counted_kwh);near(d.synthetic_double_counted_kwh/d.synthetic_correct_total_kwh-1,d.synthetic_overcount_fraction);assert.ok(d.source_flow_paths>d.source_distinct_fans);assert.equal(d.actual_fan_energy_kwh,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
