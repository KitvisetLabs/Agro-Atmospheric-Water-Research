import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03au_tec_equal_accepted_energy_budget.json',import.meta.url),'utf8'));
test("equal accepted output arithmetic",()=>{const d=read();for(const c of d.cases){assert(Math.abs(c.kWh_per_accepted_L-c.W/c.mL_h/.8)<1e-12);assert(Math.abs(c.kWh_per_accepted_L*c.max_tariff_USD_kWh-.1)<1e-12)}});test("efficiency vs time tradeoff",()=>{const d=read();assert(d.cases[2].kWh_per_accepted_L<d.cases[1].kWh_per_accepted_L&&d.cases[2].hours_per_accepted_L>d.cases[1].hours_per_accepted_L)});test("do not quote estimated cost as observed",()=>{const d=read();assert(d.actual_tariff===null&&d.actual_acceptance===null&&d.observed_LCOW===null)});
