import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03bb_te_review_capacity_cost_unit.json',import.meta.url),'utf8'));
test("capacity dimension",()=>{const d=read();assert.equal(d.derived.capital_capacity_index,d.synthetic_paid_capex_USD/d.synthetic_daily_L);assert.ok(d.derived.capital_capacity_index>1000*d.derived.synthetic_capital_only_USD_per_accepted_L[0])});
test("availability",()=>{const d=read();assert.equal(d.derived.synthetic_capital_only_USD_per_accepted_L[1],2*d.derived.synthetic_capital_only_USD_per_accepted_L[0]);assert.ok(Math.abs(d.derived.synthetic_capital_only_USD_per_accepted_L[0]-d.synthetic_paid_capex_USD/(d.synthetic_daily_L*365*d.synthetic_years*d.synthetic_accepted_fraction))<1e-12)});
test("actual cost held",()=>{const d=read();assert.equal(d.actual_paid_capex,null);assert.equal(d.actual_accepted,null);assert.equal(d.actual_LCOW,null)});
