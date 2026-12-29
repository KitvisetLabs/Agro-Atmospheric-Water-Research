import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bm_abudhabi_paired_energy_scope.json',import.meta.url),'utf8'));
test("product of reported means",()=>{const d=read();assert(Object.values(d.reported).every((r,i)=>Math.abs(r.l_day*r.kwh_l-d.conditional_kwh_day[i])<1e-8))});test("lower SEC does not imply lower daily energy",()=>{const d=read();assert(d.reported.dual.kwh_l<d.reported.single.kwh_l&&d.conditional_kwh_day[1]>d.conditional_kwh_day[0])});test("raw bypass excludes accepted output",()=>{const d=read();assert(d.filtration_bypassed&&d.accepted_water===null&&d.paired_actual_total_kwh===null)});
