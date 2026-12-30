import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bw_joint_hours_startup_denominator_scope.json',import.meta.url),'utf8'));
test('AW-G03BW control 1',()=>{const c=a=>a.reduce((s,x,i)=>s+(x>d.toy_dew_threshold&&d.toy_solar[i]>d.toy_solar_threshold),0);assert.deepEqual([c(d.toy_dew_A),c(d.toy_dew_B)],d.toy_joint);assert.deepEqual(d.toy_expected_independent_count,[1,1]);});
test('AW-G03BW control 2',()=>{assert.deepEqual(d.toy_joint.map(x=>Math.max(0,x-d.toy_startup_hour)),d.toy_post_startup);assert.deepEqual(d.actual_label_joint_counts,[7,0]);});
test('AW-G03BW control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_machine_operating_hours,null);assert.equal(d.actual_qualified_volume,null);assert.equal(d.actual_accepted_LCOW,null);});
