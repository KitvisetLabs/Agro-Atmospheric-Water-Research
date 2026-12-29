import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03y_phase_change_aging.json',import.meta.url),'utf8'));
test("percentage and separate aging endpoints",()=>{const d=read();assert(Math.abs(d.rate_kg_m2_h/(1+d.improvement_pct/100)-.03694267515923567)<1e-9);assert(Math.abs(d.rate_kg_m2_h/d.condensation_efficiency-.1500646830530401)<1e-9);assert(Math.abs((d.initial_transmittance-d.aged_transmittance)/d.initial_transmittance-.1264367816091954)<1e-9);assert(Math.abs(d.aging_hours/24-20.833333333333332)<1e-9);assert(d.latent_loss_upper_fraction===.12);});test("gross gain and hours do not identify lifetime",()=>{const d=read();assert(Math.abs(d.rate_kg_m2_h*24-2.784)<1e-9);assert(Math.abs(d.rate_kg_m2_h*8-.928)<1e-9);assert(d.actual_matched_day_hours===null&&d.actual_source_water_external===null&&d.actual_field_lifetime===null&&d.actual_local_water===null);});
