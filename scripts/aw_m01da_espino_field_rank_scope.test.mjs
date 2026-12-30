import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01da_espino_field_rank_scope.json',import.meta.url),'utf8'));
test('AW-M01DA control 1',()=>{assert.deepEqual(d.reported_n.map(x=>x*x),d.reported_U_water);assert.deepEqual(d.reported_U_SEC,[0,0,0]);});
test('AW-M01DA control 2',()=>{assert.ok(d.reported_C_min_mL_h.every((x,i)=>Math.abs(x-d.reported_TEC_max_mL_h[i]-d.conditional_minimum_group_gaps_mL_h[i])<1e-8&&x>d.reported_TEC_max_mL_h[i]));});
test('AW-M01DA control 3',()=>{assert.equal(d.actual_individual_pairs,null);assert.equal(d.actual_other_climate,null);assert.equal(d.actual_qualified_output,null);assert.equal(d.accepted,null);});
