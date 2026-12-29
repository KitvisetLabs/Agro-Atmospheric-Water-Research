import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bo_fahu_rated_capacity_energy.json',import.meta.url),'utf8'));
test("rated thermal conversion",()=>{const d=read();assert(Math.abs(d.toy.thermal_l_kwh[0]*d.conversion.kw_thermal_per_tr*24-d.reported.ac_peak_l_day_tr)<1e-8)});test("duty changes thermal normalization",()=>{const d=read();assert(Math.abs(d.toy.thermal_l_kwh[1]-2*d.toy.thermal_l_kwh[0])<1e-8)});test("electric boundary unavailable",()=>{const d=read();assert(d.actual_electric_kwh===null&&d.actual_accepted===null&&d.actual_tr===null)});
