import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cw_alkhawlani_hybrid_water_input_scope.json',import.meta.url),'utf8'));
test('AW-M01CW control 1',()=>{assert.ok(Math.abs(d.reported_output_L_day/d.reported_field_area_m2-d.conditional_area_output_L_m2_day)<1e-8);});
test('AW-M01CW control 2',()=>{assert.ok(Math.abs(d.reported_dispersion_L_day/d.reported_field_area_m2-d.conditional_area_dispersion)<1e-8);});
test('AW-M01CW control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_air_only_fraction,null);assert.equal(d.actual_external_water_input,null);assert.equal(d.actual_qualified_water,null);});
