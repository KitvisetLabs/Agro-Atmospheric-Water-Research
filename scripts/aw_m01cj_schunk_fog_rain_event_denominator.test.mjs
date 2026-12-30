import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cj_schunk_fog_rain_event_denominator.json',import.meta.url),'utf8'));
test('AW-M01CJ derived scope',()=>{assert.ok(Math.abs(d.conditional_weighted_event_fraction-.2323)<.00001);});
test('AW-M01CJ distinct endpoint',()=>{assert.ok(d.day_fraction>.44&&d.day_fraction<.45);});
test('AW-M01CJ unresolved endpoint',()=>{assert.equal(d.actual_rain_volume_fraction,null);assert.equal(d.accepted,null);});
