import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ak_ultrasonic_recovery_energy_gate.json',import.meta.url),'utf8'));
test('extraction-only boundary and feasible overhead',()=>{const {facts:f,derived:d}=read();assert(Math.abs(d.mean_kWh_kg-.1486111111111111)<1e-12);assert(Math.abs(d.recovery_floor_mean-f.mean_extraction_MJ_kg/f.reported_dew_ideal_MJ_kg)<1e-12);assert(d.recovery_floor_mean>.92&&d.recovery_floor_scaled>.99);assert(d.mean_at_90pct_recovery>f.reported_dew_ideal_MJ_kg);assert(d.overhead_budget_at_perfect_scaled<.005);assert(Math.abs(d.ratio_of_mean_energy_pct-421.8691588785047)<1e-9)});
test('source lab cycles and extrapolation are separate, quality hold',()=>{const {facts:f,derived:d,gates:g}=read();assert(f.sorption_cycles===10&&f.extraction_cycles===11);assert(f.projected_rows*f.projected_array_yield_L_m2_day===d.projected_5row_yield);assert(f.min_first_cycle_MJ_kg<f.min_repeated_MJ_kg&&f.min_repeated_MJ_kg<f.mean_extraction_MJ_kg);assert(f.measured_Li_mg_L_range[1]>f.measured_Li_mg_L_range[0]);assert(Object.values(g).every(v=>v===false))});
