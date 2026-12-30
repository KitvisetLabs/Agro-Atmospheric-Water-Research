import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cf_abadam_storage_median_scope.json',import.meta.url),'utf8'));
test('AW-M04CF control 1',()=>{assert.ok(d.reported_dissolved_med_before_ppb.every((x,i)=>Math.abs(1-d.reported_dissolved_med_week_ppb[i]/x-d.conditional_median_reduction_fraction[i])<1e-8));});
test('AW-M04CF control 2',()=>{assert.notEqual(d.reported_metals_n,d.reported_other_n);assert.ok(d.reported_turbidity_median[1]<d.reported_turbidity_median[0]);});
test('AW-M04CF control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_paired_median_change,null);assert.equal(d.actual_removed_mass,null);assert.equal(d.actual_microbiology,null);assert.equal(d.actual_potability,null);});
