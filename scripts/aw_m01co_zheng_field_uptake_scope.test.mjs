import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01co_zheng_field_uptake_scope.json',import.meta.url),'utf8'));
test('AW-M01CO control 1',()=>{assert.ok(Math.abs(d.reported_field_peak_uptake_g_g/d.reported_lab_uptake_g_g-d.conditional_ratio)<1e-9);});
test('AW-M01CO control 2',()=>{assert.ok(d.conditional_ratio>.65&&d.conditional_ratio<.66);assert.equal(d.actual_matched_conditions,false);});
test('AW-M01CO control 3',()=>{assert.equal(d.actual_collected_mass,null);assert.equal(d.accepted,null);});
