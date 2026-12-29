import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ar_kmutt_14ml_prototype.json',import.meta.url),'utf8'));
const d=read(),r=d.reported,s=d.synthetic;test("unit conversion and scale sensitivity",()=>{assert(r.mL_day/1000===.0144);assert(Math.ceil(s.target_L/(r.mL_day/1000))===1389);assert(Math.ceil(s.target_L/(r.mL_day/1000*.5))===2778);assert(s.linear_units_assumed)});test("conditional annual liquid only",()=>{assert(Math.abs(r.mL_day/1000*s.days-4.32)<1e-9);assert(d.unknown.includes("actual test duration and environmental trace"));assert(d.actual_lcow===null)});test("negative baseline cannot be invented",()=>{assert(d.unknown.includes("pre-modification baseline"));assert(d.unknown.includes("metered electricity and full CAPEX"))})
