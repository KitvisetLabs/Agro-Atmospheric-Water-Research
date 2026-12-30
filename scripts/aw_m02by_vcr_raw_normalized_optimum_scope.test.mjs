import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02by_vcr_raw_normalized_optimum_scope.json',import.meta.url),'utf8'));
test("two different optima",()=>{const d=read();assert.notEqual(d.raw_max_on_min,d.near_ref_max_on_min);assert.equal(d.derived.raw_vs_near_20_ratio,4.8)});
test("sensitivity threshold",()=>{const d=read();assert.ok(Math.abs(d.derived.synthetic_local_slope_threshold-179)<1e-8);assert.ok(d.near_ref_rows[2].dp_C!==d.near_ref_rows[3].dp_C)});
test("no operational inference",()=>{const d=read();assert.equal(d.matched_condition_effect,null);assert.equal(d.actual_annual_output,null);assert.equal(d.accepted,null)});
