import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bl_dynamic_polymer_uptake.json',import.meta.url),'utf8'));
test('capacity gain',()=>{const d=read();assert(Math.abs(d.at90rh_after_cycles_g_g/d.at90rh_initial_g_g-d.capacity_ratio)<1e-12)});test('throughput crossover',()=>{const d=read();assert(Math.abs(d.minimum_relative_cycle_frequency*d.capacity_ratio-1)<1e-12);assert(.8*d.capacity_ratio<1)});test('unknown actual recovery',()=>{const d=read();assert(d.collected_water===null&&d.cycle_duration===null&&d.field_durability===null)});
