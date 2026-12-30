import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bz_aloraini_dispatch_accounting_comparator_scope.json',import.meta.url),'utf8'));
test('AW-G03BZ control 1',()=>{assert.ok(Math.abs(d.reported_ranked_L/d.reported_naive_L-d.conditional_annual_ratio)<1e-8);});
test('AW-G03BZ control 2',()=>{assert.ok(Math.abs(d.reported_example_same_allocation_eq11-d.reported_example_naive_eq9-d.conditional_example_accounting_gap)<1e-8);assert.ok(Math.abs(d.reported_example_exact_ranked-d.reported_example_same_allocation_eq11-d.conditional_example_ranking_gap)<1e-8);assert.equal(d.standalone_license_file_present,false);});
test('AW-G03BZ control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_common_accounting_annual_delta,null);assert.equal(d.actual_paid_cost,null);assert.equal(d.actual_accepted_LCOW,null);});
