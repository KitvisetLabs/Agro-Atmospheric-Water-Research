import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04ch_kaplan_equal_aliquot_concentration_scope.json',import.meta.url),'utf8'));
test('AW-M04CH control 1',()=>{assert.equal((d.reported_LiCl_1butanol_ug_L[0]+d.reported_LiCl_1butanol_ug_L[1])/2,d.conditional_Li_mean);assert.equal((d.reported_CaCl2_1butanol_ug_L[0]+d.reported_CaCl2_1butanol_ug_L[1])/2,d.conditional_Ca_mean);});
test('AW-M04CH control 2',()=>{assert.ok(Math.abs(d.conditional_Li_two_aliquot_mass_ug-2*d.conditional_Li_mean*d.reported_aliquot_ml/1000)<1e-8);assert.ok(Math.abs(d.conditional_Ca_two_aliquot_mass_ug-2*d.conditional_Ca_mean*d.reported_aliquot_ml/1000)<1e-8);});
test('AW-M04CH control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_full_output_concentration,null);assert.equal(d.actual_paired_recovery,null);assert.equal(d.actual_potability,null);});
