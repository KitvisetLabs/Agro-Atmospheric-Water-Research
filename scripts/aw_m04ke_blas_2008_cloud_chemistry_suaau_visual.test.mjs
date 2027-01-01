import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ke_blas_2008_cloud_chemistry_suaau_visual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04KE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2007.11.004");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1-d.cloud_h_later_umol_l/d.cloud_h_initial_umol_l,d.cloud_h_decline_fraction);near(1-d.rain_h_later_max_umol_l/d.rain_h_initial_umol_l,d.conditional_rain_h_decline_fraction[0]);near(1-d.rain_h_later_min_umol_l/d.rain_h_initial_umol_l,d.conditional_rain_h_decline_fraction[1]);near(d.suau_results_rate_l_m2_day-d.suau_methods_rate_l_m2_day,4);assert.ok(d.suau_fig5_site_heading!==d.suau_prose_site);assert.equal(d.suau_raw_report_verified,false);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
