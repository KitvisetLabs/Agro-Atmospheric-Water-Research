import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04ck_hoseinzadeh_microbial_joint_scope.json',import.meta.url),'utf8'));
test('AW-M04CK control 1',()=>{assert.ok(Math.abs(d.reported_HPC_fraction+d.reported_coliform_fraction-d.reported_joint_high_HPC_coliform_fraction-d.conditional_union_fraction)<1e-8);});
test('AW-M04CK control 2',()=>{assert.ok(Math.abs(d.reported_HPC_fraction-d.reported_joint_high_HPC_coliform_fraction-d.conditional_each_only_fraction)<1e-8);assert.notEqual(d.reported_acidity_abstract_approx,d.reported_acidity_results_approx);});
test('AW-M04CK control 3',()=>{assert.equal(d.actual_common_sample_denominator,null);assert.equal(d.actual_potability,null);assert.equal(d.actual_disinfection_effectiveness,null);assert.equal(d.accepted,null);});
