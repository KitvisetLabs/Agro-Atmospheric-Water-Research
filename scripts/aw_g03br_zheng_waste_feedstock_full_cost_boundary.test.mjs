import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03br_zheng_waste_feedstock_full_cost_boundary.json',import.meta.url),'utf8'));
test('AW-G03BR control 1',()=>{assert.equal((d.synthetic_new_feedstock_cost+d.synthetic_new_other_cost)/(d.synthetic_old_feedstock_cost+d.synthetic_old_other_cost),d.conditional_cost_ratio);});
test('AW-G03BR control 2',()=>{assert.equal(d.conditional_cost_ratio,d.conditional_accepted_yield_tie);});
test('AW-G03BR control 3',()=>{assert.equal(d.actual_processing_cost,null);assert.equal(d.actual_accepted_LCOW,null);assert.equal(d.accepted,null);});
