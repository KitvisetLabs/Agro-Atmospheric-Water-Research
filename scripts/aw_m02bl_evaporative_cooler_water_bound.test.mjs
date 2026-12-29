import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bl_evaporative_cooler_water_bound.json',import.meta.url),'utf8'));
test('gross area sensitivity',()=>{const d=read();assert(Math.abs(d.reported_peak_l_day/d.collector_area_m2-d.conditional_peak_l_m2_day)<1e-12);assert(d.conditional_average_l_m2_day<d.conditional_peak_l_m2_day)});test('toy total volumetric balance',()=>{const d=read();assert(d.toy_cooling_makeup_l.every((m,i)=>Math.abs(d.reported_peak_l_day-m-d.toy_total_water_balance_l[i])<1e-12))});test('unknown makeup and source origin',()=>{const d=read();assert(d.actual_makeup_l===null&&d.actual_water_origin_fraction===null&&d.actual_accepted_l===null)});
