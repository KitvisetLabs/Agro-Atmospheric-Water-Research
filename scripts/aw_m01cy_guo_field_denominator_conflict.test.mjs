import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cy_guo_field_denominator_conflict.json',import.meta.url),'utf8'));
test('AW-M01CY control 1',()=>{assert.ok(Math.abs(d.reported_highlight_field_L_m2_day[0]/d.reported_intro_field_L_m2_day[0]-d.conditional_highlight_intro_ratios[0])<1e-8);});
test('AW-M01CY control 2',()=>{assert.ok(Math.abs(d.reported_highlight_field_L_m2_day[1]/d.reported_intro_field_L_m2_day[1]-d.conditional_highlight_intro_ratios[1])<1e-8);assert.notEqual(d.conditional_highlight_intro_ratios[0],d.conditional_highlight_intro_ratios[1]);});
test('AW-M01CY control 3',()=>{assert.equal(d.actual_matched_area,null);assert.equal(d.actual_same_experiment,null);assert.equal(d.actual_qualified_yield,null);assert.equal(d.accepted,null);});
