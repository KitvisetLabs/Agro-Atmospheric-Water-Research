import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cj_park_irradiance_release_ratio.json',import.meta.url),'utf8'));
test('AW-M02CJ derived scope',()=>{assert.ok(d.release_fraction[2]>d.release_fraction[1]&&d.release_fraction[1]>d.release_fraction[0]);});
test('AW-M02CJ distinct endpoint',()=>{assert.ok(d.relative_fraction_per_incident[0]>d.relative_fraction_per_incident[2]);});
test('AW-M02CJ unresolved endpoint',()=>{assert.equal(d.actual_collected,null);assert.equal(d.accepted,null);});
