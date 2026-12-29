import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bo_surface_charge_cycle_scope.json',import.meta.url),'utf8'));
test('uptake average not collected water',()=>{const d=read();assert(d.uptake_g_g.every((v,i)=>Math.abs(v/d.uptake_hours-d.average_uptake_g_g_h[i])<1e-12))});test('bounded cycle response under toy assumption',()=>{const d=read();assert(d.toy_sorption_fraction.every((f,i)=>Math.abs(1/(1-f+f/d.reported_kinetics_ratio)-d.toy_cycle_speedup[i])<1e-12));assert(d.toy_cycle_speedup[1]<1.2&&Math.abs(d.toy_cycle_speedup.at(-1)-1.44)<1e-12)});test('actual unknowns',()=>{const d=read();assert(d.actual_release_time===null&&d.actual_accepted_water===null&&d.actual_energy===null)});
