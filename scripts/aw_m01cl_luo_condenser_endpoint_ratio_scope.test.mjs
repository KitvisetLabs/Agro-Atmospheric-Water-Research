import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cl_luo_condenser_endpoint_ratio_scope.json',import.meta.url),'utf8'));
test('AW-M01CL control 1',()=>{assert.ok(Math.abs((d.production_g_h[1]-d.production_g_h[0])/(d.condensation_C[0]-d.condensation_C[1])-.6)<1e-8);});
test('AW-M01CL control 2',()=>{assert.ok(d.conditional_rounded_ratio_bounds[0]<d.conditional_endpoint_ratio&&d.conditional_endpoint_ratio<d.conditional_rounded_ratio_bounds[1]);});
test('AW-M01CL control 3',()=>{assert.equal(d.actual_field_rate,null);assert.equal(d.accepted,null);});
