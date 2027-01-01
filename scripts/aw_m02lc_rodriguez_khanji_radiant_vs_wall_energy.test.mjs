import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lc_rodriguez_khanji_radiant_vs_wall_energy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US8118912B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.author_example_radiant_w*d.author_minutes_per_hour_range[i]/60,d.conditional_radiant_wh_hour[i]);near(d.synthetic_electrical_input_w*d.author_minutes_per_hour_range[i]/60,d.conditional_synthetic_wall_wh_hour[i]);}assert.ok(d.conditional_synthetic_wall_wh_hour[0]>d.conditional_radiant_wh_hour[0]);assert.equal(d.actual_wall_power_w,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
