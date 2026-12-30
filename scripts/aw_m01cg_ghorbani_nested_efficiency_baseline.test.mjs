import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cg_ghorbani_nested_efficiency_baseline.json',import.meta.url),'utf8'));
test('AW-M01CG derived scope',()=>{assert.ok(Math.abs(d.relative_increment-1.0975609756)<1e-9);});
test('AW-M01CG distinct endpoint',()=>{assert.ok(d.relative_increment-1<d.combined_gain-d.same_geometry_gain);});
test('AW-M01CG unresolved endpoint',()=>{assert.equal(d.natural_field,null);assert.equal(d.accepted,null);});
