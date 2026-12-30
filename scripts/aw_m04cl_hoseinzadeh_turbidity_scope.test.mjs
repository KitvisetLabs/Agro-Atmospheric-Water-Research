import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cl_hoseinzadeh_turbidity_scope.json',import.meta.url),'utf8'));
test('AW-M04CL control 1',()=>{assert.ok(d.reported_turbidity_mean_NTU<d.reported_table_comparator_NTU);assert.ok(d.reported_turbidity_max_NTU>d.reported_table_comparator_NTU);});
test('AW-M04CL control 2',()=>{assert.deepEqual(d.conditional_union_bounds,[Math.max(d.reported_turbidity_exceed_fraction_approx,d.reported_acidity_fraction_approx),d.reported_turbidity_exceed_fraction_approx+d.reported_acidity_fraction_approx]);assert.equal(d.conditional_overlap_bounds[1],Math.min(d.reported_turbidity_exceed_fraction_approx,d.reported_acidity_fraction_approx));});
test('AW-M04CL control 3',()=>{assert.equal(d.actual_joint_quality_samples,null);assert.equal(d.actual_separate_aliquot_protocol,null);assert.equal(d.actual_qualified_water,null);assert.equal(d.accepted,null);});
