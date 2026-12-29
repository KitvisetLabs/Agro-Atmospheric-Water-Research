import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bz_asli_continuous_denominator.json',import.meta.url),'utf8'));
test("hourly daily scope",()=>{const d=read();assert(d.derived.constant_24h_kg>d.daily_kg);assert(Math.abs(d.derived.equiv_hours-12.38805970149)<1e-9)});test("different denominators",()=>{const d=read();assert(d.sorbent_mass===null&&d.actual_duty===null)});test("thermal not electricity",()=>{const d=read();assert(d.electrical_sec===null&&d.accepted===null)});
