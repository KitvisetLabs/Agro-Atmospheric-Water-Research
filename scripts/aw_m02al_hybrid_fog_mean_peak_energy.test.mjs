import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02al_hybrid_fog_mean_peak_energy.json',import.meta.url),'utf8'));
test('conditional rate/area and power pairing changes SEC',()=>{const {facts:f,derived:d}=read();assert(Math.abs(d.conditional_mean_kg_h-.16695)<1e-12);assert(Math.abs(d.conditional_peak_kg_h-.23532)<1e-12);assert(d.conditional_mean_SEC_Wh_kg[0]>f.reported_SEC_Wh_kg);assert(d.conditional_peak_SEC_Wh_kg[0]<f.reported_SEC_Wh_kg&&d.conditional_peak_SEC_Wh_kg[1]>f.reported_SEC_Wh_kg);assert(d.power_implied_by_mean_W<8&&d.power_implied_by_peak_W>8&&d.power_implied_by_peak_W<10)});
test('distinct mode shares and artificial origin gate',()=>{const {facts:f,gates:g}=read();assert(f.aggregate_modes_pct.reduce((a,b)=>a+b,0)===100);assert(f.fog_generated_from_liquid&&f.paired_rate_power===null&&f.fog_generator_energy===null);assert(f.comparable_active_runs===18);assert(Object.values(g).every(v=>!v))});
