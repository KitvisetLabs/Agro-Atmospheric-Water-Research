import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bp_guo_seasonal_cost_tie_scope.json',import.meta.url),'utf8'));
test('AW-G03BP control 1',()=>{assert.ok(Math.abs(d.conditional_equal_cost_raw_ratio-1.4)<1e-9);});
test('AW-G03BP control 2',()=>{assert.ok(Math.abs(d.conditional_summer_accepted-d.conditional_autumn_accepted)<1e-9);});
test('AW-G03BP control 3',()=>{assert.equal(d.actual_LCOW,null);assert.equal(d.actual_season_accepted_fraction,null);assert.equal(d.accepted,null);});
