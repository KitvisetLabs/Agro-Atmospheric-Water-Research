import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cn_wei_uptake_cycle_durability_scope.json',import.meta.url),'utf8'));
test('AW-M03CN derived scope',()=>{assert.ok(d.uptake_ratio>3&&d.uptake_ratio<4);});
test('AW-M03CN distinct endpoint',()=>{assert.equal(d.reported_cycles,30);});
test('AW-M03CN unresolved endpoint',()=>{assert.equal(d.actual_lifetime,null);assert.equal(d.accepted,null);});
