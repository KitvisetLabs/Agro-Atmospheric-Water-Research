import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01au_origami_fog_array_scale.json',import.meta.url),'utf8'));
test('unit and array conversion',()=>{const d=read();const a=d.array_g/1000/d.array_m2/d.array_h;assert(Math.abs(a-3.3021375)<1e-9);assert(Math.abs(d.peak_mg_cm2_h*.01-17.9729)<1e-9);assert(a/(d.stable_mg_cm2_h*.01)<.21)});test('conditional comparator',()=>{const d=read();assert(d.peak_mg_cm2_h/(1+d.relative_gain_planar)<d.peak_mg_cm2_h/(1+d.relative_gain_micro));assert(d.actual_matched_scale_efficiency===null)});test('crop scope',()=>{const d=read();assert(d.germination_fraction===1);assert(d.germination_days===3);assert(d.actual_accepted_cost===null)})
