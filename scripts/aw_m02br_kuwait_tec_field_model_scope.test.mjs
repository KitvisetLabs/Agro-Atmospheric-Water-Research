import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02br_kuwait_tec_field_model_scope.json',import.meta.url),'utf8'));
test("field and chamber separate",()=>{const d=read();assert(Math.abs(d.derived.field_over_chamber-231/405)<1e-9&&d.derived.field_over_chamber<.6)});test("model not observed",()=>{const d=read();assert(d.derived.model_over_chamber>1&&d.reported.model_8h_ml!==d.reported.chamber_8h_ml)});test("no full annual or energy",()=>{const d=read();assert(d.derived.field_rate===28.875&&d.actual_comparable_energy===null&&d.actual_annual===null&&d.actual_accepted===null)});
