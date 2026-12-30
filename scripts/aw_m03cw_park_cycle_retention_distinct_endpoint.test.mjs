import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cw_park_cycle_retention_distinct_endpoint.json',import.meta.url),'utf8'));
test('AW-M03CW control 1',()=>{assert.ok(Math.abs(d.uptake_retained*d.release_ratio_retained-d.conditional_product)<1e-8);});
test('AW-M03CW control 2',()=>{assert.ok(d.Ti_retained>1);assert.equal(d.cycles,20);});
test('AW-M03CW control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_collected_retention,null);assert.equal(d.actual_long_term_life,null);});
