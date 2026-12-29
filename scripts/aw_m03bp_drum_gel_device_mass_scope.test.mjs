import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bp_drum_gel_device_mass_scope.json',import.meta.url),'utf8'));
test('matched denominator conditional',()=>{const d=read();assert(Math.abs(d.outdoor_water_kg_kg_device/d.outdoor_water_kg_kg_gel-d.conditional_gel_mass_fraction)<1e-12);assert(d.conditional_gel_mass_fraction<.003)});test('inverse denominator',()=>{const d=read();assert(Math.abs(d.conditional_device_per_gel*d.conditional_gel_mass_fraction-1)<1e-12)});test('not actual installed mass',()=>{const d=read();assert(d.actual_gel_mass===null&&d.actual_device_mass===null&&d.actual_accepted_water===null)});
