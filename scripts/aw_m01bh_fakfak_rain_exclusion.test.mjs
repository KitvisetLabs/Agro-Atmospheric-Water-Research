import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bh_fakfak_rain_exclusion.json',import.meta.url),'utf8'));
test('calendar and nonrain distinct',()=>{const d=read();assert(d.nonrain_rows+d.excluded_rain_rows===d.visible_dated_rows);assert(d.reported_duration-d.visible_dated_rows===3)});test('reported mean denominator',()=>{const d=read();assert(d.reported_total_ml.every((v,i)=>Math.abs(v/d.nonrain_rows-d.nonrain_mean_ml[i])<1e-12));assert(d.visible_calendar_lower_ml_day.every((v,i)=>v<d.nonrain_mean_ml[i]))});test('rain missing not true zero',()=>{const d=read();assert(d.rain_only_fog_yield===null&&d.accepted_l===null)});
