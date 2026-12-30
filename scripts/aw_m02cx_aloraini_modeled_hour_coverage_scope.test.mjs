import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cx_aloraini_modeled_hour_coverage_scope.json',import.meta.url),'utf8'));
test('AW-M02CX control 1',()=>{assert.equal(d.reported_positive_hours+d.reported_zero_hours,d.reported_model_hours);assert.equal(d.calendar_leap_year_hours-d.reported_model_hours,d.conditional_hour_gap);});
test('AW-M02CX control 2',()=>{assert.ok(Math.abs(d.reported_dew_at_or_below_floor/d.reported_zero_hours-d.conditional_dew_floor_share)<1e-8);assert.ok(d.conditional_dew_floor_share<1);});
test('AW-M02CX control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_missing_hours_definition,null);assert.equal(d.actual_operating_hours,null);assert.equal(d.actual_qualified_yield,null);});
