import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kt_mileta_2001_croatia_window.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01KT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/wp-content/uploads/2023/07/i-Mileta-2001-Croatia-Fog-Water.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(.12+.7+32+71+41,d.reported_sfc_total_l_m2);assert.equal(5+31+30+31+10,d.window_calendar_days);near(d.reported_sfc_total_l_m2/d.window_calendar_days,d.conditional_calendar_avg_l_m2_day);near(d.rainless_day_max_l_m2_day/d.all_day_max_l_m2_day,d.conditional_max_ratio);assert.equal(d.actual_fog_only_total,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
