import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bs_hkust_field_cycle_scope.json',import.meta.url),'utf8'));
test("large observed mean within cross-run reported range",()=>{const d=read();assert(d.derived.large_mean_ml_cycle>=d.reported.range_ml_cycle[0]&&d.derived.large_mean_ml_cycle<=d.reported.range_ml_cycle[1])});test("different count distinct scope",()=>{const d=read();assert(d.reported.small_cycles!==d.reported.large_cycles&&d.small_condensate===null)});test("mass basis approximate only",()=>{const d=read();assert(Math.abs(d.derived.implied_mof_g-d.reported.large_mof_approx_g)<1&&d.actual_qualified_water===null)});
