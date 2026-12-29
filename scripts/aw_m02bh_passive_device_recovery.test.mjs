import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bh_passive_device_recovery.json',import.meta.url),'utf8'));
test('paired single run',()=>{const d=read();assert(Math.abs(d.field_liquid_ml/d.field_gain_g-d.conditional_recovery)<1e-12);assert(d.early_liquid_ml<d.field_liquid_ml)});test('outer footprint distinct',()=>{const d=read();assert(Math.abs(d.field_range_g_day[1]/(d.outer_m[0]*d.outer_m[1])-d.conditional_outer_area_max_ml_m2_day)<1e-8);assert(d.conditional_outer_area_max_ml_m2_day<d.reported_area_values[0])});test('unknown accepted',()=>{const d=read();assert(d.actual_solar_area_m2===null&&d.actual_accepted_l===null)});
