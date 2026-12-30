import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cm_fotia_characteristic_time_endpoint.json',import.meta.url),'utf8'));
test('AW-M03CM derived scope',()=>{assert.ok(d.fraction_at_tau<.8);});
test('AW-M03CM distinct endpoint',()=>{assert.ok(Math.abs(d.exact_time_factor_80-1.6094379)<1e-7);});
test('AW-M03CM unresolved endpoint',()=>{assert.equal(d.actual_cycle_liquid,null);assert.equal(d.accepted,null);});
