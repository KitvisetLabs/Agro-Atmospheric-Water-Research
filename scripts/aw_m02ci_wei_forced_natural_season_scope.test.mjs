import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02ci_wei_forced_natural_season_scope.json',import.meta.url),'utf8'));
test('AW-M02CI derived scope',()=>{assert.ok(Math.abs(d.conditional_natural_L_m2_day*1.305-2.95)<1e-9);});
test('AW-M02CI distinct endpoint',()=>{assert.ok(d.ratio_winter_to_indoor<.5);});
test('AW-M02CI unresolved endpoint',()=>{assert.equal(d.actual_fan_Wh,null);assert.equal(d.accepted,null);});
