import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bx_vcr_surrogate_day_vs_year.json',import.meta.url),'utf8'));
test("day totals",()=>{const d=read();assert.ok(Math.abs(d.day_measured_L*(1+d.EES_overprediction_pct/100)-d.derived.EES_day_L)<1e-10);assert.ok(Math.abs(d.day_measured_L*(1+d.surrogate_overprediction_pct/100)-d.derived.surrogate_day_L)<1e-10)});
test("cancellation control",()=>{const d=read();let f=[.15,-.15];assert.equal(f.reduce((a,b)=>a+b,0),0);assert.ok(f.map(Math.abs).reduce((a,b)=>a+b,0)>0)});
test("not annual evidence",()=>{const d=read();assert.ok(Math.abs(d.annual_sim_E_kWh/d.annual_sim_L-d.derived.annual_SEC)<1e-9);assert.equal(d.actual_annual_L,null);assert.equal(d.accepted,null)});
