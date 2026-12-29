import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bf_braid_cover_cost.json',import.meta.url),'utf8'));
test('cover vs gross volume',()=>{const d=read();assert(d.relative_cover>d.relative_volume&&d.relative_volume>1)});test('fixed cost crossover',()=>{const d=read();assert(Math.abs((d.crossover+d.relative_cover)/(d.crossover+1)-d.relative_volume)<1e-12);assert(d.conditional_spread_crossover[0]<d.crossover&&d.crossover<d.conditional_spread_crossover[1])});test('not observed cost',()=>{const d=read();assert(d.actual_cost===null&&d.actual_material_mass===null&&d.accepted_water===null)});
