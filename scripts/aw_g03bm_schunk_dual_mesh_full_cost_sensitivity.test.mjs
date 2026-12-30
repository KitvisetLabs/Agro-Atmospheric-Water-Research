import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bm_schunk_dual_mesh_full_cost_sensitivity.json',import.meta.url),'utf8'));
test('AW-G03BM derived scope',()=>{assert.ok(Math.abs(d.reported_mesh_quantity_multiplier*d.synthetic_baseline_fractions.mesh+d.reported_grid_quantity_multiplier*d.synthetic_baseline_fractions.grid+d.synthetic_baseline_fractions.other-d.conditional_cost_ratio)<1e-9);});
test('AW-G03BM distinct endpoint',()=>{assert.equal(d.conditional_cost_ratio,d.conditional_yield_ratio_for_tie);});
test('AW-G03BM unresolved endpoint',()=>{assert.equal(d.actual_accepted_LCOW,null);assert.equal(d.accepted,null);});
