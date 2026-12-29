import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bg_dual_utility_pooling.json',import.meta.url),'utf8'));
test('implied electricity',()=>{const d=read();assert(d.volumes_l.every((x,i)=>Math.abs(x*d.sec_kwh_l[i]-d.implied_kwh[i])<1e-10))});test('pool outputs not day ratios',()=>{const d=read();assert(Math.abs(d.pooled_sec-d.implied_kwh.reduce((a,b)=>a+b)/d.volumes_l.reduce((a,b)=>a+b))<1e-12);assert(d.pooled_sec<d.simple_mean_sec)});test('no cooling credit or accepted water without measurement',()=>{const d=read();assert(d.actual_cooling_kwh===null&&d.accepted_l===null)});
