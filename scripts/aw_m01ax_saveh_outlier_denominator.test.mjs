import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ax_saveh_outlier_denominator.json',import.meta.url),'utf8'));
test('conditional removal',()=>{const d=read();const value=(d.events*d.mean_ml-d.low_units*d.min_ml)/(d.events-d.low_units);assert(Math.abs(value-352.7777777778)<1e-8);assert(Math.abs(value-d.reported_excluded_mean_ml)>10)});test('season scenario',()=>{const d=read();assert(d.mean_ml*d.warm_days/1000===38.7);assert(d.actual_daily_accepted===null)});test('not corrected',()=>{const d=read();assert(d.actual_unit_event_mapping===null);assert(d.low_units===2)})
