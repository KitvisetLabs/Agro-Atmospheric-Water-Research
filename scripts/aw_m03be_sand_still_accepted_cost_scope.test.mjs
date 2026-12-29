import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03be_sand_still_accepted_cost_scope.json',import.meta.url),'utf8'));
test('conditional cost per accepted liter',()=>{const d=read();assert(Math.abs(d.collected_cost_usd_l/.8-.1075)<1e-12);assert(Math.abs(d.collected_cost_usd_l/.5-.172)<1e-12);assert(d.actual_accepted_fraction===null)});test('conditional proportional payback',()=>{const d=read();assert(d.source_payback_months/.8===22.8125);assert(d.source_payback_months/.5===36.5);assert(d.actual_cash_payback===null)});test('gross not accepted',()=>{const d=read();assert(d.collected_range_l_m2[0]<d.collected_range_l_m2[1]);assert(d.actual_lifetime_cost===null)})
