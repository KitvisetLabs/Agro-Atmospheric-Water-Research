import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cg_abadam_ph_log_median_scope.json',import.meta.url),'utf8'));
test('AW-M04CG control 1',()=>{assert.ok(Math.abs(d.pH_medians[1]-d.pH_medians[0]-d.conditional_difference)<1e-8);});
test('AW-M04CG control 2',()=>{assert.ok(Math.abs(10**(-d.conditional_difference)-d.conditional_activity_ratio)<1e-8);assert.equal(d.n,12);});
test('AW-M04CG control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_paired_median_ratio,null);assert.equal(d.actual_buffering,null);assert.equal(d.actual_potability,null);});
