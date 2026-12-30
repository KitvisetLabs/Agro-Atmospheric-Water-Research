import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03da_lu_outdoor_mass_denominator_scope.json',import.meta.url),'utf8'));
test('AW-M03DA control 1',()=>{assert.ok(Math.abs(d.reported_outdoor_collected_g/d.reported_outdoor_uptake_g_g-d.conditional_min_dry_mass_g)<1e-8);});
test('AW-M03DA control 2',()=>{assert.ok(d.conditional_min_dry_mass_g>1);assert.ok(d.reported_lab_released_fraction<1);});
test('AW-M03DA control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_dry_mass_g,null);assert.equal(d.actual_same_sample_mass_balance,null);assert.equal(d.actual_recovery,null);});
