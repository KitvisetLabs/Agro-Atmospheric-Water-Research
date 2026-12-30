import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cx_li_fog_transfer_scope.json',import.meta.url),'utf8'));
test('AW-M01CX control 1',()=>{assert.ok(Math.abs(d.reported_study_error_pp[0]-d.reported_curve_error_pp[1]-d.conditional_range_gap_pp)<1e-8);});
test('AW-M01CX control 2',()=>{assert.ok(d.reported_curve_split_pp[1]>d.reported_record_split_pp[1]);assert.equal(d.reported_calibration_n,50);});
test('AW-M01CX control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_target_machine,null);assert.equal(d.actual_yield,null);});
