import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03aw_eritrea_program_budget_scope.json',import.meta.url),'utf8'));
test("program budget conditional threshold",()=>{const d=read();assert(Math.ceil(d.program_budget_EUR/(d.mixed_total_L*d.toy.q*d.toy.target))===d.toy.minimum_seasons);assert(d.toy.cost_2>d.toy.target&&d.toy.cost_3<d.toy.target)});test("half attribution boundary",()=>{const d=read();assert(Math.ceil(d.program_budget_EUR/(.5*d.mixed_total_L*d.toy.q*d.toy.target))===5)});test("no lifecycle inference",()=>{const d=read();assert(d.actual_capital===null&&d.actual_paid_cost===null&&d.actual_lifetime===null&&d.actual_accepted===null)});
