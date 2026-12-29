import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ap_babol_air_only_cost_bound.json',import.meta.url),'utf8'));
test("fraction threshold",()=>{const d=read();assert(Math.abs(d.derived.fraction_ratio_threshold-d.reported.B_cpl/d.reported.A_cpl)<1e-9)});test("toy accepted air cost reversal",()=>{const d=read();assert(d.reported.B_cpl<d.reported.A_cpl&&d.reported.B_cpl/d.toy.B_air_accepted>d.reported.A_cpl/d.toy.A_air_accepted)});test("annual shown not observed",()=>{const d=read();assert(d.derived.A_if_peak365!==d.reported.A_annual_l_m2&&d.derived.B_if_peak365!==d.reported.B_annual_l_m2&&d.actual_annual_air===null&&d.actual_cpl===null)});
