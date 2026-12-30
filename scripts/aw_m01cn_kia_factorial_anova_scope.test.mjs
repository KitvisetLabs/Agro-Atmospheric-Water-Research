import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cn_kia_factorial_anova_scope.json',import.meta.url),'utf8'));
test('AW-M01CN control 1',()=>{assert.equal(d.main_factor_levels.reduce((a,b)=>a*b,1),48);});
test('AW-M01CN control 2',()=>{assert.equal(d.selected_combinations*d.condenser_heights,d.reported_runs);assert.ok(Math.abs(d.anova_ss.reduce((a,b)=>a+b)-d.reported_total_ss)<1e-9);});
test('AW-M01CN control 3',()=>{assert.equal(d.actual_complete_anova_scope,null);assert.equal(d.actual_generalization,null);assert.equal(d.accepted,null);});
