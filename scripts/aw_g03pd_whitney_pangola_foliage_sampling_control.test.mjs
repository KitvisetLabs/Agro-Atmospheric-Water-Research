import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pd_whitney_pangola_foliage_sampling_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ctahr.hawaii.edu/oc/freepubs/pdf/DP-28.pdf#page=43");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.sample_square_cm/100)**2,d.sample_area_m2);near(d.source_sample_counts_2cm[0]*d.synthetic_plot_n/d.readings_min,d.synthetic_minutes_2cm[0]);near(d.source_sample_counts_2cm[1]*d.synthetic_plot_n/d.readings_min,d.synthetic_minutes_2cm[1]);near(d.source_sample_count_3cm*d.synthetic_plot_n/d.readings_min,d.synthetic_minutes_3cm);assert.equal(d.species_slope_equal,false);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
