import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bd_atacama_first_flush_acidity_scope.json',import.meta.url),'utf8'));
test("pH ratio separate from concentration",()=>{const d=read();assert(Math.abs(d.derived.h_ratio_low-10**(d.reported.advective_ph[0]-d.reported.orographic_ph))<1e-9&&d.derived.h_ratio_high===10)});test("mean below comparison not all samples",()=>{const d=read();assert(d.reported.poster_mean_as<d.reported.poster_historical_limit&&d.reported.poster_mean_as+d.reported.poster_as_sd>d.reported.poster_historical_limit&&d.actual_sample_exceedance_count===null)});test("same campaign not replicate",()=>{const d=read();assert(!d.independent_campaigns&&d.reported.poster_events!==d.reported.poster_trajectory_events&&d.actual_qualified===null)});
