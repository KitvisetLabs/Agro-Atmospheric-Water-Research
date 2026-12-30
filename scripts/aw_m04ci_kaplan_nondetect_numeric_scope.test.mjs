import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04ci_kaplan_nondetect_numeric_scope.json',import.meta.url),'utf8'));
test('AW-M04CI control 1',()=>{assert.equal(d.reported_LiCl_dichloromethane_first_ug_L<d.reported_most_detection_limit_ug_L,d.conditional_Li_reported_below_generic);});
test('AW-M04CI control 2',()=>{assert.equal(d.reported_LiCl_dichloromethane_second,'n.d.');assert.equal(d.reported_CaCl2_second,'n.d.');assert.ok(d.reported_CaCl2_first_ug_L>d.reported_most_detection_limit_ug_L);});
test('AW-M04CI control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_compound_specific_limit,null);assert.equal(d.actual_nondetect_concentration,null);assert.equal(d.actual_potability,null);});
