import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03co_park_retention_label_discrepancy.json',import.meta.url),'utf8'));
test('AW-M03CO derived scope',()=>{assert.ok(Math.abs(d.abstract_Li_retained_pct-d.body_Li_retained_pct-d.Li_label_difference_pp)<1e-9);});
test('AW-M03CO distinct endpoint',()=>{assert.equal(d.abstract_Li_retained_pct,d.body_uptake_retained_pct);});
test('AW-M03CO unresolved endpoint',()=>{assert.equal(d.independently_verified_Li_retention,null);assert.equal(d.accepted,null);});
