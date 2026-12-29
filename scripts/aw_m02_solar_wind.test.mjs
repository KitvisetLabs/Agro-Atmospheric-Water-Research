import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02i_solar_wind.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('solar-wind device energy boundary and ideal normalization only',()=>{
 const x=read(),r=x.reported,d=x.derived;
 near(r.lab_four_sun_g_8h/1000/(r.lab_four_sun_L_m2_h*r.lab_duration_h),d.lab_implied_desorp_area_m2);
 near(r.lab_four_sun_L_m2_h/4,d.four_sun_nominal_one_sun_equivalent_L_m2_h);
 near(r.outdoor_three_h_L_m2_h/r.outdoor_received_suns_range[1],d.outdoor_nominal_one_sun_equivalent_L_m2_h[0]);
 near(r.outdoor_three_h_L_m2_h/r.outdoor_received_suns_range[0],d.outdoor_nominal_one_sun_equivalent_L_m2_h[1]);
 near(1-r.lab_four_sun_eff_fan_inclusive/r.lab_four_sun_eff_fan_excluded,d.conditional_fan_denominator_fraction_four_sun);
 near(1-r.lab_one_sun_eff_fan_inclusive/r.lab_one_sun_eff_fan_excluded,d.conditional_fan_denominator_fraction_one_sun);
 near(r.lab_four_sun_L_m2_h/r.lab_one_sun_rate_L_m2_h,d.raw_lab_rate_ratio);
 assert(r.lab_motor_for_belt===true&&r.lab_HVAC_ambient_control===true && r.outdoor_wind_mechanical===true);
 assert(x.actual_full_aperture_area===null&&x.actual_full_energy_boundary===null&&x.actual_local_usable_water===null&&x.actual_local_LCOW===null);
});
