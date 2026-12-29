import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03h_soil_hydration_heat.json',import.meta.url),'utf8'));
test('outdoor and annual context',()=>{const d=read(),near=(a,b,t=.0001)=>Math.abs(a-b)<t;assert(near(d.cao_outdoor_night_capture_g_g/d.cao_laboratory_capacity_g_g,.31034483));assert(d.cao_reported_germination[0].day!==d.cao_reported_germination[1].day);assert(d.cao_reported_germination[0].pct-d.cao_reported_germination[1].pct===30);assert(d.cao_sample_n===null&&d.cao_actual_root_zone_L===null);assert(near(d.bai_reported_day_mm*365,295.65));assert(near(d.bai_reported_day_mm*365/.51,579.705882));assert(near(d.bai_reported_day_mm*120,97.2));assert(near(100*(d.bai_reported_day_mm*120)/(d.bai_reported_day_mm*365/.51),16.767123));assert(d.bai_actual_annual_L===null&&Object.values(d.actual_site).every(x=>x===null));});
