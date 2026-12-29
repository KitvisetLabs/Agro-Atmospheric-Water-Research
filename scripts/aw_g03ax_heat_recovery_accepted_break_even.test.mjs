import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ax_heat_recovery_accepted_break_even.json',import.meta.url),'utf8'));
test("savings and threshold",()=>{const d=read();assert(Math.abs(d.reported.baseline_kWh-d.reported.recovered_kWh-d.derived.saving)<1e-9);assert(d.derived.threshold>.85&&d.derived.threshold<.9)});test("SEC rank reverses",()=>{const d=read();assert(d.toy.SEC[0]>d.reported.baseline_kWh&&d.toy.SEC[1]<d.reported.baseline_kWh)});test("no pairing invented",()=>{const d=read();assert(d.actual_paired_cycle_yield===null&&d.actual_accepted===null&&d.actual_cost===null)});
