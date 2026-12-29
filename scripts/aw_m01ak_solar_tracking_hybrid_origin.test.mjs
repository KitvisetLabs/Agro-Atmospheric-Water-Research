import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ak_solar_tracking_hybrid_origin.json',import.meta.url),'utf8'));
test('hybrid total versus atmospheric-design night denominator',()=>{const {facts:f,derived:d}=read();assert(Math.abs(f.tracked_day_kg_m2+f.tracked_night_kg_m2-f.tracked_24h_kg_m2)<1e-12);assert(Math.abs((f.tracked_24h_kg_m2/f.fixed_24h_kg_m2-1)*100-d.total_gain_pct)<1e-12);assert(Math.abs(d.night_share-.12658227848101267)<1e-12);assert(Math.abs(d.tracked_average_flux-f.conclusion_energy_printed)<.0001);assert(d.all_freshwater_over_night_gross===7.9)});
test('unknown control night and energy units gate comparison',()=>{const {facts:f,derived:d,gates:g}=read();assert(f.control_night===null&&f.measured_origin_tracer===null);assert(Math.abs(f.tracked_night_kg_m2-f.fixed_24h_kg_m2-d.conditional_atmospheric_night_delta_bounds[0])<1e-12);assert(d.conditional_atmospheric_night_delta_bounds[1]===.1);assert(f.absorptivity_results!==f.absorptivity_conclusion);assert(Object.values(g).every(v=>!v))});
