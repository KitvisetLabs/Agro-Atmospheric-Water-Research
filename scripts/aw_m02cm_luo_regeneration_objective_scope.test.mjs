import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cm_luo_regeneration_objective_scope.json',import.meta.url),'utf8'));
test('AW-M02CM control 1',()=>{assert.equal(new Set([d.water_max_temp_C,d.thermal_max_temp_C,d.exergy_max_temp_C]).size,3);});
test('AW-M02CM control 2',()=>{assert.ok(d.condensation_test_exergy_pct>d.exergy_max_pct);assert.equal(d.actual_joint_optimum,null);});
test('AW-M02CM control 3',()=>{assert.equal(d.actual_full_system_energy,null);assert.equal(d.accepted,null);});
