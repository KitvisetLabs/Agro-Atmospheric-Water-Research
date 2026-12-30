import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cy_aloraini_capacity_delta_conflict.json',import.meta.url),'utf8'));
test('AW-M02CY control 1',()=>{assert.ok(Math.abs(d.reported_annual_L[1]-d.reported_annual_L[0]-d.conditional_first_delta_L)<1e-8);});
test('AW-M02CY control 2',()=>{assert.ok(Math.abs(d.reported_annual_L[3]-d.reported_annual_L[2]-d.conditional_last_delta_L)<1e-8);assert.ok(d.conditional_last_delta_L>d.source_text_last_delta_under_L);assert.ok(d.conditional_ceiling_gap_L<10);assert.ok(d.source_conflict);});
test('AW-M02CY control 3',()=>{assert.equal(d.actual_storage_sizing,null);assert.equal(d.actual_paid_LCOW,null);assert.equal(d.accepted,null);});
