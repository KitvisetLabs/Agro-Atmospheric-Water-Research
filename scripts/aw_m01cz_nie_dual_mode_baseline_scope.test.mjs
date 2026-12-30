import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cz_nie_dual_mode_baseline_scope.json',import.meta.url),'utf8'));
test('AW-M01CZ control 1',()=>{assert.ok(Math.abs(d.reported_hourly_kg_m2/(1+d.reported_gain_over_bare_fraction)-d.conditional_bare_hourly_kg_m2)<1e-8);});
test('AW-M01CZ control 2',()=>{assert.ok(Math.abs(d.reported_hourly_kg_m2*24-d.conditional_full24h_kg_m2)<1e-8);assert.notEqual(d.reported_night_factor_over_RC,1+d.reported_gain_over_bare_fraction);});
test('AW-M01CZ control 3',()=>{assert.equal(d.actual_24h_window,null);assert.equal(d.actual_lifetime_years,null);assert.equal(d.actual_qualified_volume,null);assert.equal(d.accepted,null);});
