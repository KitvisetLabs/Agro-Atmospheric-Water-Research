import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02da_matzen_electric_cycle_scope.json',import.meta.url),'utf8'));
test('AW-M02DA control 1',()=>{assert.ok(Math.abs(d.reported_footprint_m2*d.reported_specific_L_m2_cycle[0]-d.conditional_L_cycle[0])<1e-8);assert.ok(Math.abs(d.reported_footprint_m2*d.reported_specific_L_m2_cycle[1]-d.conditional_L_cycle[1])<1e-8);});
test('AW-M02DA control 2',()=>{assert.ok(Math.abs(d.conditional_L_cycle[0]*d.reported_electric_Wh_L[0]-d.conditional_electric_Wh_cycle_outer[0])<1e-8);assert.ok(Math.abs(d.conditional_L_cycle[1]*d.reported_electric_Wh_L[1]-d.conditional_electric_Wh_cycle_outer[1])<1e-8);});
test('AW-M02DA control 3',()=>{assert.equal(d.actual_thermal_input,null);assert.equal(d.actual_paired_cycle_energy,null);assert.equal(d.actual_qualified_output,null);assert.equal(d.accepted,null);});
