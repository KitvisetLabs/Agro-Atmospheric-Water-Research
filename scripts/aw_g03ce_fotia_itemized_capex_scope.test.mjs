import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03ce_fotia_itemized_capex_scope.json',import.meta.url),'utf8'));
test('AW-G03CE control 1',()=>{assert.equal(d.reported_capex_components_EUR.reduce((a,b)=>a+b),d.conditional_item_sum_EUR);assert.equal(d.reported_approx_capex_EUR-d.conditional_item_sum_EUR,d.conditional_approx_minus_sum_EUR);});
test('AW-G03CE control 2',()=>{assert.equal(d.reported_structure_rule_fraction*(d.reported_pipe_EUR+d.reported_HEX_EUR),d.conditional_structure_rule_EUR);assert.equal(d.conditional_structure_rule_EUR-d.reported_structure_EUR,d.conditional_structure_residual_EUR);assert.ok(Math.abs(d.reported_capex_components_EUR[0]/d.conditional_item_sum_EUR-d.conditional_sorbent_share_of_item_sum)<1e-8);});
test('AW-G03CE control 3',()=>{assert.equal(d.actual_quoted_period_and_scope,null);assert.equal(d.actual_installed_cost,null);assert.equal(d.actual_usable_LCOW,null);assert.equal(d.accepted,null);});
