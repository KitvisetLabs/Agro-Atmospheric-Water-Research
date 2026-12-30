import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ba_solar_grid_annual_cost_decimal.json',import.meta.url),'utf8'));
test("CRF arithmetic",()=>{const d=read();let c=d.i*(1+d.i)**d.n/((1+d.i)**d.n-1);assert.ok(Math.abs(c-d.derived.crf)<1e-10);assert.ok(d.derived.cost_rows.every((r,i)=>r.FAC/d.reported_FAC[i]>9.9&&r.FAC/d.reported_FAC[i]<10.1))});
test("CPL and annual gross assumption",()=>{const d=read();assert.ok(d.derived.cost_rows.every((r,i)=>r.CPL/d.reported_CPL[i]>9.9&&r.CPL/d.reported_CPL[i]<10.1));assert.ok(Math.abs(d.derived.continuous_max_L-d.modeled_annual_L)<.1)});
test("cost held",()=>{const d=read();assert.equal(d.actual_paid_cost,null);assert.equal(d.actual_annual_L,null);assert.equal(d.accepted,null)});
