import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ay_cof_gel_multicycle.json',import.meta.url),'utf8'));
test('per-cycle field normalization',()=>{const d=read();assert(Math.abs(d.field_l_kg_day/d.field_cycles_day-8/15)<1e-12);assert(d.field_l_kg_day/(d.field_cycles_day*d.lab_max_uptake)<.145)});test('rate vs capacity',()=>{const d=read();assert(d.lab_max_uptake/d.lab_rate>3.08);assert(d.actual_matched_recovery===null)});test('conditional lab baseline',()=>{const d=read();assert(d.lab_max_uptake/d.original_cof_retio>.318);assert(d.cycles_leakage_report===50);assert(d.actual_accepted_lcow===null)})
