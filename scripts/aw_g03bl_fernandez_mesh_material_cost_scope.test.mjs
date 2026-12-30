import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bl_fernandez_mesh_material_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03BL derived scope',()=>{assert.ok(Math.abs(d.conditional_FogHa_to_Raschel_yield*d.Raschel_to_FogHa_high_wind_yield-1)<1e-9);});
test('AW-G03BL distinct endpoint',()=>{assert.deepEqual(d.conditional_equal_life_material_cost_per_gross_ratio,[5.5,8.25]);});
test('AW-G03BL unresolved endpoint',()=>{assert.equal(d.actual_LCOW,null);assert.equal(d.accepted,null);});
