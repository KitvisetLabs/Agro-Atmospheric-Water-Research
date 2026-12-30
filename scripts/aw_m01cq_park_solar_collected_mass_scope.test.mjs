import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cq_park_solar_collected_mass_scope.json',import.meta.url),'utf8'));
test('AW-M01CQ control 1',()=>{assert.ok(Math.abs(d.collected_g_g*d.dry_g-d.conditional_collected_g)<1e-8);});
test('AW-M01CQ control 2',()=>{assert.ok(Math.abs(d.collected_g_g/d.uptake_g_g-d.ratio_means)<1e-8);assert.notEqual(d.ratio_means,d.reported_mean_yield);});
test('AW-M01CQ control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_field_area_yield,null);});
