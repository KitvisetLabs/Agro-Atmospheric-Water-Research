import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cp_park_separate_high_rh_series_scope.json',import.meta.url),'utf8'));
test('AW-M03CP derived scope',()=>{assert.equal(d.separate_nominal_hours,55);});
test('AW-M03CP distinct endpoint',()=>{assert.ok(d.release_pct_range[1]>d.release_pct_range[0]);});
test('AW-M03CP unresolved endpoint',()=>{assert.equal(d.actual_independent_combined_cycles,null);assert.equal(d.accepted,null);});
