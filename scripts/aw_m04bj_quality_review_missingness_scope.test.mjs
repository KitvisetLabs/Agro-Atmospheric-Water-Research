import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bj_quality_review_missingness_scope.json',import.meta.url),'utf8'));
test("nested selection scope",()=>{const d=read();assert.ok(d.untreated_studies<=d.numeric_quality_studies&&d.numeric_quality_studies<=d.quality_studies&&d.quality_studies<=d.bibliometric_studies)});
test("missingness bounds",()=>{const d=read();assert.equal(d.untreated_units-d.turbidity_units,d.derived.unknown_units);assert.equal(d.derived.logical_max,(d.turbidity_exceed+d.derived.unknown_units)/d.untreated_units);assert.ok(d.derived.logical_min<d.derived.observed_turbidity_rate&&d.derived.logical_max>d.derived.observed_turbidity_rate)});
test("not accepted",()=>{const d=read();assert.equal(d.actual_device_prevalence,null);assert.equal(d.actual_litre_weighted_exceedance,null);assert.equal(d.accepted,null)});
