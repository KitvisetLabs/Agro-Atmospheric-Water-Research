import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bp_namibia_wet_day_scope.json',import.meta.url),'utf8'));
test("implied wet-time ratios",()=>{const d=read();assert(d.reported.every((r,i)=>Math.abs(r.all_l/r.wet_l-d.derived[i])<1e-9&&d.derived[i]<1))});test("time basis contributes site comparison",()=>{const d=read();assert(d.reported[1].all_l/d.reported[0].all_l>d.reported[1].wet_l/d.reported[0].wet_l)});test("actual counts unavailable",()=>{const d=read();assert(d.actual_event_count===null&&d.actual_local_accepted===null)});
