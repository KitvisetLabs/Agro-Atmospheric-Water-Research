import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bl_tenerife_gauge_time_scope.json',import.meta.url),'utf8'));
test("area inferred not declared",()=>{const d=read();assert(Math.abs(d.derived.implied_area_m2*d.reported.area_normalized_l_m2-d.reported.raw_l)<1e-8)});test("duration normalizations differ",()=>{const d=read();assert(d.derived.fog_day_equiv>d.derived.logged_day_equiv&&d.derived.logged_day_equiv>d.derived.calendar_zero_fill)});test("above threshold count not actual fog-day proportion",()=>{const d=read();assert(d.reported.above_8_days*3===d.reported.period_days&&d.actual_local_collection===null)});
