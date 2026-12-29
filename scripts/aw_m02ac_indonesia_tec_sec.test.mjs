import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ac_indonesia_tec_sec.json',import.meta.url),'utf8'));
test('conversion and unmatched benchmark ratio',()=>{const d=read(),a=d.avg_SEC_kWh_m3/1000,b=d.thai_other_reported_energy_kWh_day/d.thai_other_reported_awg_L_day;assert(Math.abs(a-10.6854)<1e-10);assert(Math.abs(a/b-42.7416)<1e-10);assert(Math.abs(d.reported_mL_hour[0]*3-9.9)<1e-10);assert(Math.abs(d.reported_mL_hour[1]*3-27.9)<1e-10);});
test('hypothetical cost and missing matched proof',()=>{const d=read(),x=d.avg_SEC_kWh_m3/1000;assert(Math.abs(x*4-42.7416)<1e-10);assert(d.runs_at_least===25);assert(d.actual_local_L===null&&d.actual_matched_comparison===null&&d.actual_quality===null&&d.actual_full_cost===null);});
