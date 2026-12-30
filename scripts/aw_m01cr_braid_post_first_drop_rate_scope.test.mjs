import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cr_braid_post_first_drop_rate_scope.json',import.meta.url),'utf8'));
test('AW-M01CR control 1',()=>{assert.ok(d.first_s.every((x,i)=>d.duration_s-x===d.conditional_postfirst_s[i]));});
test('AW-M01CR control 2',()=>{assert.ok(d.conditional_postfirst_ratio<d.conditional_volume_ratio);assert.ok(d.volume_ml.every((x,i)=>Math.abs(x/d.conditional_postfirst_s[i]-d.conditional_postfirst_ml_s[i])<1e-8));});
test('AW-M01CR control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_time_resolved_flow,null);assert.equal(d.actual_field_yield,null);});
