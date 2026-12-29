import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bw_shcp_cycle_textural_scope.json',import.meta.url),'utf8'));
test("capture per cycle not water sold",()=>{const d=read();assert(Math.abs(d.derived.capture_per_cycle-.058)<1e-9&&d.actual_qualified_liquid===null)});test("different stability endpoints",()=>{const d=read();assert(d.derived.BET_relative_decline>.1&&d.reported.uptake_decline_120_cycles<.05)});test("lab cycles not field life",()=>{const d=read();assert(d.reported.lab_scale_cost_only&&d.actual_field_life===null)});
