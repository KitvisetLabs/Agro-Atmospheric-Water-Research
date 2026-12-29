import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ca_aerogel_cycle_day_estimate.json',import.meta.url),'utf8'));
test("cycle arithmetic",()=>{const d=read();assert(d.derived.ideal_cycles*(d.adsorb_h+d.release_h)===24);assert(Math.abs(d.derived.ideal_day-4.802932)<1e-9)});test("estimate is not measured",()=>{const d=read();assert(d.estimated_daily_kg_kg<d.derived.ideal_day&&d.observed_daily_collected===null&&d.actual_cycles===null)});test("acceptance unknown",()=>{assert(read().accepted===null)});
