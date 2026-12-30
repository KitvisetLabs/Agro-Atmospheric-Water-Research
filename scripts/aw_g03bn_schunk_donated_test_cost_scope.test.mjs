import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03bn_schunk_donated_test_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03BN control 1',()=>{assert.equal(d.synthetic_service_cost/d.synthetic_accept_L,d.conditional_cost_per_L[0]);});
test('AW-G03BN control 2',()=>{assert.equal((d.synthetic_service_cost+d.synthetic_testing_costs[2])/d.synthetic_accept_L,d.conditional_cost_per_L[2]);});
test('AW-G03BN control 3',()=>{assert.equal(d.actual_paid_market_cost,null);assert.equal(d.actual_accepted_LCOW,null);assert.equal(d.accepted,null);});
