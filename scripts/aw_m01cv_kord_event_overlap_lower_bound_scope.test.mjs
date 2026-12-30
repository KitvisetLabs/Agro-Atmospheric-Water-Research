import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cv_kord_event_overlap_lower_bound_scope.json',import.meta.url),'utf8'));
test('AW-M01CV control 1',()=>{assert.ok(d.simulated_counts.every((x,i)=>x-d.field_count===d.conditional_min_model_only[i]));});
test('AW-M01CV control 2',()=>{assert.ok(d.simulated_counts.every((x,i)=>x-d.synthetic_overlap_if_some_missing[i]===d.conditional_sim_only_overlap30[i]));assert.equal(d.field_count-30,d.conditional_obs_only_overlap30);});
test('AW-M01CV control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_event_overlap,null);assert.equal(d.actual_paired_false_positives,null);assert.equal(d.actual_field_yield,null);});
