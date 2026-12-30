import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bv_guan_batch_cost_denominator_scope.json',import.meta.url),'utf8'));
test('AW-G03BV control 1',()=>{assert.ok(Math.abs(d.reported_desert_yield/d.reported_austin_yield-d.conditional_cost_ratio_at_equal_raw_L_cost)<1e-8);});
test('AW-G03BV control 2',()=>{assert.ok(Math.abs(d.conditional_desert_raw_cost_ratio*d.conditional_cost_ratio_at_equal_raw_L_cost-1)<1e-8);assert.notEqual(d.reported_austin_batches,d.reported_desert_batches);});
test('AW-G03BV control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_paid_cost,null);assert.equal(d.actual_matched_qualified_volume,null);assert.equal(d.actual_accepted_LCOW,null);});
