import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ar_membrane_model_cost_duty.json',import.meta.url),'utf8'));
test("displayed model cost reconstructed conditional",()=>{const d=read();assert(Math.abs(d.derived.full_hours_cost-.31)<.005&&d.derived.implied_hours>8760)});test("power and energy basis",()=>{const d=read();assert(Math.abs(d.derived.power_ratio-d.derived.sec_kwh_l)<.01&&d.reported.vcr_kw+d.reported.vacuum_kw<d.reported.power_kw)});test("duty sensitivity not actual",()=>{const d=read();assert(Math.abs(d.toy.conditional_cost-d.derived.full_hours_cost/(.5*.8))<1e-9&&d.actual_annual_output===null&&d.actual_total_cost===null&&d.actual_accepted===null)});
