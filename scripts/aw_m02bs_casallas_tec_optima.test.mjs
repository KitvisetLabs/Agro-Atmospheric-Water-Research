import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bs_casallas_tec_optima.json',import.meta.url),'utf8'));
test("optima are distinct",()=>{const d=read();assert(d.runs[1].mL_h>d.runs[2].mL_h);assert(d.derived.sec_kWh_L[2]<d.derived.sec_kWh_L[1])});test("abstract mismatch retained",()=>{const d=read();assert(Math.abs(d.body_max_mL_h/d.abstract_max_mL_h-10)<1e-10)});test("no acceptance from output",()=>{const d=read();assert(d.accepted_L===null&&d.field_lifetime===null)});
