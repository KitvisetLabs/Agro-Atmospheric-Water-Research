import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03az_vcr_schedule_fixed_cost_crossover.json',import.meta.url),'utf8'));
test("conditional annual",()=>{const d=read();assert.ok(Math.abs(d.annual_base_L*d.modeled_retained_fraction-d.derived.schedule_L)<1e-9);assert.ok(Math.abs(d.derived.schedule_L*d.modeled_scheduled_SEC-d.derived.schedule_kWh)<1e-9)});
test("equal-cost crossover and reversals",()=>{const d=read();let cost=(F,V,S)=>F/V+d.synthetic_tariff_THB_kWh*S;let f=d.derived.equal_annual_fixed_cost_crossover_THB;assert.ok(Math.abs(cost(f,d.annual_base_L,d.derived.base_SEC)-cost(f,d.derived.schedule_L,d.modeled_scheduled_SEC))<1e-9);assert.ok(cost(0,d.derived.schedule_L,d.modeled_scheduled_SEC)<cost(0,d.annual_base_L,d.derived.base_SEC));assert.ok(cost(2*f,d.derived.schedule_L,d.modeled_scheduled_SEC)>cost(2*f,d.annual_base_L,d.derived.base_SEC))});
test("no actual LCOW",()=>{const d=read();assert.equal(d.actual_annual_q,null);assert.equal(d.actual_equal_fixed_cost,null);assert.equal(d.actual_tariff,null);assert.equal(d.actual_LCOW,null)});
