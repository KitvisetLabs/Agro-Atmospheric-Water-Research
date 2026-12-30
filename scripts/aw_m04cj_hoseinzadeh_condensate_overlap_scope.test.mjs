import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cj_hoseinzadeh_condensate_overlap_scope.json',import.meta.url),'utf8'));
test('AW-M04CJ control 1',()=>{assert.equal(Math.max(d.reported_acidic_fraction,d.reported_microbial_fraction),d.conditional_union_bounds[0]);assert.equal(Math.min(1,d.reported_acidic_fraction+d.reported_microbial_fraction),d.conditional_union_bounds[1]);});
test('AW-M04CJ control 2',()=>{assert.equal(Math.max(0,d.reported_acidic_fraction+d.reported_microbial_fraction-1),d.conditional_overlap_bounds[0]);assert.equal(Math.min(d.reported_acidic_fraction,d.reported_microbial_fraction),d.conditional_overlap_bounds[1]);});
test('AW-M04CJ control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_same_sample_basis,null);assert.equal(d.actual_joint_count,null);assert.equal(d.actual_potability,null);});
