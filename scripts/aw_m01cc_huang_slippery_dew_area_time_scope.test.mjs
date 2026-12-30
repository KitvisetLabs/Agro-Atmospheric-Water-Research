import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01cc_huang_slippery_dew_area_time_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M01CC");assert.ok(d.source.startsWith("https://"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(Math.abs(d.derived.conditional_outdoor_L_m2-.025)<1e-12);assert.ok(Math.abs(d.derived.unmatched_rate_ratio-10.8)<1e-10);assert.equal(d.actual_field_daily_L_m2,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
