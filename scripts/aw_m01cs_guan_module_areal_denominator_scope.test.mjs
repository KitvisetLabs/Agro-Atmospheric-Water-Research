import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cs_guan_module_areal_denominator_scope.json',import.meta.url),'utf8'));
test('AW-M01CS control 1',()=>{assert.ok(Math.abs(d.austin_dual_L/d.austin_areal_L_m2_d-d.conditional_austin_area_m2)<1e-8);});
test('AW-M01CS control 2',()=>{assert.equal(d.conditional_equal_module_L,d.austin_dual_L/2);assert.ok(d.cloudy_L_per_module<d.conditional_equal_module_L);});
test('AW-M01CS control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_area_basis,null);assert.equal(d.actual_module_equal_output,null);assert.equal(d.actual_comparable_cloudy_period,null);});
