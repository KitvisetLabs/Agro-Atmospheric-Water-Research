import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bn_babol_mixed_still_resource.json',import.meta.url),'utf8'));
test("gross ratio",()=>{const d=read();assert(Math.abs(d.derived.gross_ratio-d.reported.B_peak_l_m2_day/d.reported.A_peak_l_m2_day)<1e-9)});test("mixed source can reverse gross ranking",()=>{const d=read();assert(d.reported.B_peak_l_m2_day>d.reported.A_peak_l_m2_day&&d.reported.B_peak_l_m2_day*d.toy.B_atmospheric_share<d.reported.A_peak_l_m2_day*d.toy.A_atmospheric_share)});test("gross energy not atmospheric energy",()=>{const d=read();assert(d.basin_liquid_input&&d.source_partition===null&&d.actual_qualified_atmospheric_water===null&&Math.abs(d.derived.gross_l_kwh-22.4/120)<1e-9)});
