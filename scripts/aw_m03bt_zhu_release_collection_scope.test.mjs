import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bt_zhu_release_collection_scope.json',import.meta.url),'utf8'));
test("absolute sample scaling",()=>{const d=read();assert(Math.abs(d.derived.liquid_g-d.reported.sample_g*d.reported.collected_kg_kg)<1e-8)});test("display ratio different from declared",()=>{const d=read();assert(Math.abs(d.derived.first_ratio-d.reported.reported_collected_fraction)>.03&&d.derived.implied_captured_kg_kg>d.reported.first_actual_uptake_kg_kg)});test("capture/release/quality separate",()=>{const d=read();assert(d.reported.peak_capture>d.reported.peak_production&&d.actual_exact_capture_denominator===null&&d.actual_qualified_water===null)});
