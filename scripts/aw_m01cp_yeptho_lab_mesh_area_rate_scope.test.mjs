import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cp_yeptho_lab_mesh_area_rate_scope.json',import.meta.url),'utf8'));
test('AW-M01CP control 1',()=>{assert.ok(Math.abs(d.reported_rate_g_cm2_h*10-d.conditional_rate_kg_m2_h)<1e-8);});
test('AW-M01CP control 2',()=>{assert.ok(Math.abs(d.reported_dispersion_g_cm2_h*10-d.conditional_dispersion_kg_m2_h)<1e-8);assert.equal(d.reported_lab_generated_fog,true);});
test('AW-M01CP control 3',()=>{assert.equal(d.actual_area_basis,null);assert.equal(d.actual_field_yield,null);assert.equal(d.accepted,null);});
