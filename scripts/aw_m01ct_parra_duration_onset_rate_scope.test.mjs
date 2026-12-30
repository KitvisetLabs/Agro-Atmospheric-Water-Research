import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01ct_parra_duration_onset_rate_scope.json',import.meta.url),'utf8'));
test('AW-M01CT control 1',()=>{assert.equal(d.reported_experiment_h[1]-d.reported_experiment_h[0],5);assert.ok(d.toy_collected_3h.every((x,i)=>Math.abs(x-(3-d.toy_onset_h[i])*d.toy_rate[i])<1e-8));});
test('AW-M01CT control 2',()=>{assert.ok(d.toy_collected_8h.every((x,i)=>Math.abs(x-(8-d.toy_onset_h[i])*d.toy_rate[i])<1e-8));assert.ok(d.toy_collected_3h[0]>d.toy_collected_3h[1]);});
test('AW-M01CT control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_time_resolved_field_yield,null);assert.equal(d.actual_surface_ranking,null);});
