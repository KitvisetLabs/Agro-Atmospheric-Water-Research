import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bo_luo_process_sec_overhead_sensitivity.json',import.meta.url),'utf8'));
test('AW-G03BO control 1',()=>{assert.ok(Math.abs(1-d.reported_process_reduction_fraction-d.synthetic_new_process)<1e-9);});
test('AW-G03BO control 2',()=>{assert.ok(d.conditional_full_new[2]===1&&d.conditional_full_new[3]>1);});
test('AW-G03BO control 3',()=>{assert.equal(d.actual_full_energy,null);assert.equal(d.actual_cost,null);assert.equal(d.accepted,null);});
