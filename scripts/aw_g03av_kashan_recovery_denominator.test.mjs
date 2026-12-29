import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03av_kashan_recovery_denominator.json',import.meta.url),'utf8'));
test("target reverses",()=>{const d=read();assert(d.toy.mean_cost>d.toy.target&&d.toy.rounded_cost<d.toy.target)});test("mean versus rounded",()=>{const d=read();assert(Math.abs(d.toy.mean_raw-d.rate_mean*d.toy.hours)<1e-12);assert(Math.abs(d.toy.mean_accepted-d.toy.mean_raw*d.toy.q)<1e-12)});test("no cost inference",()=>{const d=read();assert(d.actual_accepted===null&&d.actual_paid_cost===null&&d.full_lcow===null)});
