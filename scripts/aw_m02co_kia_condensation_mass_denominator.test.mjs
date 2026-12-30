import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02co_kia_condensation_mass_denominator.json',import.meta.url),'utf8'));
test('AW-M02CO control 1',()=>{assert.ok(Math.abs(d.conditional_one_hour_pct[0]-3.007518797)<1e-8);});
test('AW-M02CO control 2',()=>{assert.ok(Math.abs(d.conditional_one_hour_pct[2]-d.reported_condensation_pct[2])<.02);});
test('AW-M02CO control 3',()=>{assert.equal(d.actual_full_energy,null);assert.equal(d.actual_matched_vapor_series,null);assert.equal(d.accepted,null);});
