import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ac_sut_hospital_hvac_water_scope.json',import.meta.url),'utf8'));
test('water balances',()=>{const d=read();for(const r of d.rows){assert(Math.abs(r.c/r.w-5/6)<1e-12);assert(Math.abs((r.w-r.c)/r.w-1/6)<1e-12)}});test('distinct energy metric',()=>{const d=read();assert(d.model_recycle_kwh_m3/1000===.0001);assert(d.model_cost_reduction_pct===1.6);assert(d.actual_condensate_generated===null)});test('no operational transfer',()=>{const d=read();assert(d.rows[1].t===24);assert(d.actual_accepted_irrigation===null)})
