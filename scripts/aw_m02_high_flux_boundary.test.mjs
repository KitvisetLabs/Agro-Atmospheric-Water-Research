import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02h_high_flux_boundary.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('two reported Guo field yield scopes not interchangeable',()=>{
const x=read(),r=x.reported_guo,d=x.derived;
near(r.abstract_scaled_summer_L_m2_day/r.intro_summer_L_m2_day,d.guo_summer_abstract_to_intro);
near(r.abstract_scaled_autumn_L_m2_day/r.intro_autumn_L_m2_day,d.guo_autumn_abstract_to_intro);
assert(Math.abs(d.guo_summer_abstract_to_intro-d.guo_autumn_abstract_to_intro)>.5);
near(1-r.abstract_scaled_autumn_L_m2_day/r.abstract_scaled_summer_L_m2_day,d.guo_abstract_seasonal_drop_fraction);
near(1-r.intro_autumn_L_m2_day/r.intro_summer_L_m2_day,d.guo_intro_seasonal_drop_fraction);
near(r.efficiency_improved_pct-r.efficiency_initial_pct,d.guo_efficiency_change_percentage_points);
near(r.efficiency_improved_pct/r.efficiency_initial_pct-1,d.guo_efficiency_relative_gain);
assert(r.area_footprint_relationship===null&&x.actual_area_scaling===null);
});
test('greenhouse recycle and latent load crosscheck do not prove net new water or electrical power',()=>{
const x=read(),r=x.reported_ma,d=x.derived;
near(r.greenhouse_night_L_m2_day/r.lab_max_L_m2_day,d.ma_greenhouse_to_lab_yield_ratio);
near(r.lab_max_L_m2_day/r.lab_operating_hours,d.ma_lab_rate_L_m2_h);
near(r.lab_max_L_m2_day/r.lab_operating_hours*x.illustrative_latent_reference_kJ_kg/3600,d.ma_lab_latent_process_load_kW_m2);
near(x.reported_guo.abstract_scaled_summer_L_m2_day*x.illustrative_latent_reference_kJ_kg/3600,d.guo_abstract_summer_latent_process_kWh_m2_day);
assert(r.actual_external_water_origin_fraction===null&&x.actual_full_energy_boundary===null&&x.actual_new_atmospheric_usable_water===null&&x.actual_local_LCOW===null);
});
