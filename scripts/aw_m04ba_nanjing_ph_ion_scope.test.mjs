import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ba_nanjing_ph_ion_scope.json',import.meta.url),'utf8'));
test("sample mix not population prevalence",()=>{const d=read();assert(d.reported.dew_n+d.reported.frost_n+d.reported.fog_n+d.reported.rain_n===d.derived.total_n&&d.derived.fog_sample_share===2/44)});test("pH and burden distinct",()=>{const d=read();assert(d.toy.alkaline_tic>d.toy.max&&d.toy.acidic_tic<d.toy.max&&d.reported.mean_dew_ph>7)});test("no eligibility inferred",()=>{const d=read();assert(d.actual_numeric_ion_rows===null&&d.actual_microbiology===null&&d.actual_accepted===null)});
