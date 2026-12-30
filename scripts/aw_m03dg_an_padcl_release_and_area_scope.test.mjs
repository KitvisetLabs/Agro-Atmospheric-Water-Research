import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03dg_an_padcl_release_and_area_scope.json',import.meta.url),'utf8'));
test('AW-M03DG control 1',()=>{assert.ok(d.reported_equilibrium_uptake_g_g.every((v,i)=>Math.abs(v*d.reported_release_frac-d.conditional_release_if_matched_g_g[i])<1e-8));});
test('AW-M03DG control 2',()=>{assert.ok(Math.abs(d.reported_equilibrium_h+d.reported_release_min/60-d.conditional_cycle_h)<1e-8);assert.ok(Math.abs(24/d.conditional_cycle_h-d.conditional_nominal_cycles_day)<1e-8);});
test('AW-M03DG control 3',()=>{assert.equal(d.actual_matched_uptake_release,null);assert.equal(d.actual_sorbent_loading_kg_m2,null);assert.equal(d.actual_qualified_output,null);assert.equal(d.accepted,null);});
