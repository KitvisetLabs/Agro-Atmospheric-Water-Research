import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03aj_sorbent_amortization_scope.json',import.meta.url),'utf8'));
test('equal-output ten cycle sensitivity',()=>{const d=read();assert(Math.abs(d.reported_sorbent_cost_for_kg_capacity_usd/10-d.conditional_cost_at_equal_10_cycles)<1e-12);assert(d.conditional_cost_at_equal_10_cycles>d.reported_cost_usd_per_kg)});test('conditional equivalent cycles',()=>{const d=read();assert(d.conditional_cycle_equivalent>15&&d.conditional_cycle_equivalent<16);assert(Math.abs(d.conditional_cycle_equivalent*d.reported_cost_usd_per_kg-39.85)<1e-9)});test('not actual lifecycle',()=>{const d=read();assert(d.actual_cost_basis===null&&d.actual_lifetime===null&&d.actual_accepted_lcow===null)});
