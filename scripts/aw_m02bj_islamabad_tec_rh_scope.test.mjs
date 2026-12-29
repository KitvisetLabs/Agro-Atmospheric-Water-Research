import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bj_islamabad_tec_rh_scope.json',import.meta.url),'utf8'));
test('rate ratio',()=>{const d=read();assert(Math.abs(d.recorded_ml_h[1]/d.recorded_ml_h[0]-d.rate_ratio)<1e-12)});test('conditional duration only',()=>{const d=read();assert(d.recorded_ml_h.every((v,i)=>Math.abs(v*d.toy_operating_hours/1000-d.toy_gross_l[i])<1e-12))});test('actual boundary unknowns',()=>{const d=read();assert(d.actual_device_energy===null&&d.actual_accepted_l===null&&d.actual_lcow===null&&d.low_rh_temperature_c===null)});
