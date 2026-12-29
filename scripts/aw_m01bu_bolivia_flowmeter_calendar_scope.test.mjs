import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bu_bolivia_flowmeter_calendar_scope.json',import.meta.url),'utf8'));
test("calendar rate",()=>{const d=read();assert(Math.abs(d.derived.d30-d.reported_L_d)<1);assert(d.derived.d31<d.reported_L_d);assert(d.derived.person30>9&&d.derived.person31<9)});test("area sum",()=>{const d=read();assert(Math.abs(d.site_area_m2.reduce((a,b)=>a+b,0)-d.derived.total_area)<1e-12)});test("scope hold",()=>{const d=read();assert(d.actual_meter_days===null&&d.fog_only===null&&d.accepted===null)});
