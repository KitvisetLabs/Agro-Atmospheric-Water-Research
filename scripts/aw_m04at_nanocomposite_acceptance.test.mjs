import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04at_nanocomposite_acceptance.json',import.meta.url),'utf8'));
test('uptake relative not liquid',()=>{const d=read();assert(Math.abs(d.equilibrium_g_g[2]/d.equilibrium_g_g[0]-3.49/1.62)<1e-12);assert(d.actual_collected_g_g===null)});test('viability conditional',()=>{const d=read();assert(Math.abs(-Math.log10(d.e_coli_viability)-d.log_reduction_conditional)<1e-12)});test('reject unqualified water',()=>{const d=read();assert(d.accepted_liters===null&&d.leachate===null&&d.quality_panel===null)});
