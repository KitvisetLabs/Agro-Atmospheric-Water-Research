import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ci_cheng_open_air_net_day_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M03CI");assert.ok(d.source.startsWith("https://"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(d.derived.conditional_window_h===d.observed_night_h+d.observed_day_growth_h);assert.ok(Math.abs(d.derived.calendar_avg_g_m2_h-358/24)<1e-12&&d.derived.conditional_active_g_m2_h>51);assert.equal(d.actual_gross_before_evaporation,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
