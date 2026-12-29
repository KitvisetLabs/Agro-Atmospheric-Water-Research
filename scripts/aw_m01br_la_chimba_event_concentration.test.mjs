import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01br_la_chimba_event_concentration.json',import.meta.url),'utf8'));
test("concentration bound",()=>{const d=read();assert(d.water_fraction_concentrated_lower/d.day_fraction_concentrated_upper===d.derived.event_mean_over_period_mean_lower)});test("rest bound and area",()=>{const d=read();assert(Math.abs(d.derived.rest_mean_over_period_mean_upper-.5/.92)<1e-12);assert(d.derived.illustrative_area_100_L_raw_m2[1]===625)});test("do not promote to accepted annual supply",()=>{const d=read();assert(d.annual_accepted_yield===null&&d.storage_required===null&&d.lcow===null)});
