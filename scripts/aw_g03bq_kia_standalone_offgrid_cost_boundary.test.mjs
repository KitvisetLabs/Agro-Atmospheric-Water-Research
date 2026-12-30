import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bq_kia_standalone_offgrid_cost_boundary.json',import.meta.url),'utf8'));
test('AW-G03BQ control 1',()=>{assert.equal(d.reported_nominal_device_W+d.projected_controller_W+d.projected_cable_W,d.projected_total_DC_W);});
test('AW-G03BQ control 2',()=>{assert.ok(d.conditional_projected_SEC>d.conditional_standalone_SEC);});
test('AW-G03BQ control 3',()=>{assert.equal(d.actual_field_SEC,null);assert.equal(d.actual_accepted_LCOW,null);assert.equal(d.accepted,null);});
