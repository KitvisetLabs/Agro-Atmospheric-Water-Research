import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cn_guo_radiant_utilization_relative_scope.json',import.meta.url),'utf8'));
test('AW-M02CN control 1',()=>{assert.ok(Math.abs(d.reported_optimized_pct-d.reported_initial_pct-d.conditional_pp)<1e-9);});
test('AW-M02CN control 2',()=>{assert.ok(d.conditional_relative_fraction>.59&&d.conditional_relative_fraction<.61);});
test('AW-M02CN control 3',()=>{assert.equal(d.actual_whole_system_SEC,null);assert.equal(d.accepted,null);});
