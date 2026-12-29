import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03an_organogel_three_day_yield_audit.json',import.meta.url),'utf8'));
test('reported total and listed sequence disagree',()=>{const d=read(),f=d.source_facts,r=d.derived;assert(Math.abs(f.daily_g.reduce((a,b)=>a+b,0)-r.daily_sum_g)<1e-10);assert(Math.abs(f.reported_total_g-r.daily_sum_g-r.reported_minus_sum_g)<1e-10);assert(Math.abs(f.daily_g[0]/f.first_day_L_kg_day-r.inferred_sorbent_mass_g)<1e-10);assert(Math.abs(r.daily_sum_g/3/r.inferred_sorbent_mass_g-r.conditional_mean_using_sum)<1e-9);assert(Math.abs(f.reported_total_g/3/r.inferred_sorbent_mass_g-r.conditional_mean_using_printed_total)<1e-9);});
test('peak is not sustained output or cycle life',()=>{const d=read(),f=d.source_facts,r=d.derived;assert(Math.abs(f.daily_g[2]/f.daily_g[0]-r.day3_fraction)<1e-10);assert(r.conditional_mean_using_sum<f.first_day_L_kg_day&&r.conditional_mean_using_printed_total<f.first_day_L_kg_day);assert(f.GO_interlayer_reuse_cycles===15&&f.GO_reuse_period_days===45&&!f.raw_series_obtained&&Object.values(d.gates).every(x=>!x));});
