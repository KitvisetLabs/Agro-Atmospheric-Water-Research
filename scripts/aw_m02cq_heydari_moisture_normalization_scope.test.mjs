import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cq_heydari_moisture_normalization_scope.json',import.meta.url),'utf8'));
test('AW-M02CQ control 1',()=>{assert.ok(Math.abs(d.conditional_linear_interp-d.reported_table4)<.0001);});
test('AW-M02CQ control 2',()=>{assert.ok(Math.abs(d.nearest_single_dew_C[0]-d.comparison_dew_C-.05)<1e-8);assert.equal(d.actual_same_conditions,false);});
test('AW-M02CQ control 3',()=>{assert.equal(d.actual_general_optimum,null);assert.equal(d.accepted,null);});
