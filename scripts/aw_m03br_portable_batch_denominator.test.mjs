import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03br_portable_batch_denominator.json',import.meta.url),'utf8'));
test("mass volume normalization",()=>{const d=read();assert(Math.abs(d.derived.g_l_device_day*d.reported.device_l-d.reported.water_g)<1e-8);assert(d.derived.g_l_device_day!==d.reported.reported_g_l_device_day)});test("unique batch inventory sensitivity",()=>{const d=read();assert(Math.abs(d.derived.conditional_kg_per_kg_three_baskets*3-d.derived.conditional_kg_per_kg_one_basket)<1e-8&&d.actual_unique_sorbent_mass===null)});test("energy conditional mass to volume",()=>{const d=read();assert(Math.abs(d.derived.conditional_kwh_l-1.9/1.15)<1e-8&&d.actual_qualified_water===null)});
