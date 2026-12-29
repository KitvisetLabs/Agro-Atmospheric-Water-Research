import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03aa_baac_condensate_reuse.json',import.meta.url),'utf8'));
test('generation-equivalent days',()=>{const d=read(),[a,b]=d.reported_daily_generation_l;assert(d.reported_annual_reused_l/b===31.125);assert(d.reported_annual_reused_l/a===41.5);assert(d.actual_generation_days===null)});test('hypothetical 365-day utilization',()=>{const d=read(),[a,b]=d.reported_daily_generation_l;assert(d.reported_annual_reused_l/(b*365)<.086);assert(d.reported_annual_reused_l/(a*365)>.113);assert(d.actual_annual_generation_l===null)});test('paid source gate',()=>{const d=read();assert(d.actual_use_fraction===null);assert(d.actual_allocated_lcow===null);assert(d.project_since===2017)})
