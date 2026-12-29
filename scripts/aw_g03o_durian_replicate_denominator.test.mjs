import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03o_durian_replicate_denominator.json',import.meta.url),'utf8'));
test('replicate output interpretations not silently pooled',()=>{const d=read(),n=d.units*d.seedlings_per_unit;assert(n===15);assert(Math.abs(d.reported_L_day/d.seedlings_per_unit-.38)<1e-10);assert(Math.abs(d.reported_L_day/n-.12666666666666667)<1e-10);assert(Math.abs(d.reported_L_day/(d.reported_target_L_day*d.seedlings_per_unit)-.09047619047619047)<1e-10);assert(d.reporting_denominator===null);});
test('projection remains below source target',()=>{const d=read();assert(Math.abs(d.reported_fog_L_day+2*d.reported_awg_L_day-3.1)<1e-10);assert(3.1<d.reported_target_L_day);assert(Math.abs(d.reported_target_L_day-d.reported_hybrid_projection_L_day-.42)<1e-10);assert(d.actual_paired_telemetry===null&&d.actual_reservoir_L===null&&d.actual_local_L===null);});
