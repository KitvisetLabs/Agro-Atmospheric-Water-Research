import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bu_alginate_uptake_field_scope.json',import.meta.url),'utf8'));
test("laboratory time basis",()=>{const d=read();assert(Math.abs(d.derived.lab_time_normalized*d.reported.lab_hours-d.reported.lab_uptake_g_g)<1e-9)});test("scope ratio is not efficiency",()=>{const d=read();assert(d.derived.scope_ratio<1&&d.actual_paired_capture===null&&d.actual_collection_efficiency===null)});test("field accepted still unverified",()=>{const d=read();assert(d.reported.field_collection_g_g===1.09&&d.actual_accepted===null)});
