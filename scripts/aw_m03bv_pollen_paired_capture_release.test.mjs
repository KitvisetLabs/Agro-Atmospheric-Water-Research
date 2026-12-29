import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bv_pollen_paired_capture_release.json',import.meta.url),'utf8'));
test("paired ratio",()=>{const d=read();assert(Math.abs(d.derived.ratio-d.reported.collected_g_g/d.reported.captured_g_g)<1e-9&&d.derived.ratio<1)});test("rounding bounds retain below one",()=>{const d=read();assert(d.derived.rounding_interval[0]<d.derived.ratio&&d.derived.ratio<d.derived.rounding_interval[1]&&d.derived.rounding_interval[1]<1)});test("one day no lifetime",()=>{const d=read();assert(d.reported.field_days===1&&d.actual_qualified===null&&d.actual_energy===null&&d.actual_lifetime===null)});
