import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pj_whitney_mixture_cutting_window_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ctahr.hawaii.edu/oc/freepubs/pdf/DP-28.pdf#page=40");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_window_weeks/d.source_least_intensive_cut_interval_weeks,d.synthetic_long_cut_windows);near(d.synthetic_window_weeks/d.synthetic_comparator_interval_weeks,d.synthetic_short_cut_windows);assert.ok(d.synthetic_short_cut_windows>d.synthetic_long_cut_windows);assert.equal(d.actual_mixture_dm,null);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
