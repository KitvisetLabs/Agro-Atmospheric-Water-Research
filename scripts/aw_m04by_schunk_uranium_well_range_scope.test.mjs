import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04by_schunk_uranium_well_range_scope.json',import.meta.url),'utf8'));
test('AW-M04BY control 1',()=>{assert.equal(Math.max(...d.first_uranium_mg_L,...d.steady_uranium_mg_L),d.mesh_max);});
test('AW-M04BY control 2',()=>{assert.ok(Math.abs(d.conditional_well_min_over_mesh_max-9.1666666667)<1e-8);assert.equal(d.paired_events,false);});
test('AW-M04BY control 3',()=>{assert.equal(d.actual_total_quality,null);assert.equal(d.actual_current_regulatory,null);assert.equal(d.accepted,null);});
