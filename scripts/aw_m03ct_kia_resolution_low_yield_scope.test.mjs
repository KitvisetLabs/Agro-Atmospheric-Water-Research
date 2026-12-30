import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03ct_kia_resolution_low_yield_scope.json',import.meta.url),'utf8'));
test('AW-M03CT control 1',()=>{assert.ok(Math.abs(d.conditional_combined_high-.0281527)<.00001);});
test('AW-M03CT control 2',()=>{assert.ok(d.conditional_combined_low>.063&&d.conditional_combined_low<.064);});
test('AW-M03CT control 3',()=>{assert.equal(d.actual_low_row_uncertainty,null);assert.equal(d.actual_lifetime,null);assert.equal(d.accepted,null);});
