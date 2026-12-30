import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02ct_zhong_kinetic_timeconstant_scope.json',import.meta.url),'utf8'));
test('AW-M02CT control 1',()=>{assert.ok(Math.abs(d.reported_initial_rates[0]/d.reported_initial_rates[1]-d.conditional_initial_ratio)<1e-8);});
test('AW-M02CT control 2',()=>{assert.ok(d.conditional_initial_ratio<d.conditional_fit_time_ratio&&d.conditional_fit_time_ratio<d.conditional_time85_ratio);});
test('AW-M02CT control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_collected_rate_ratio,null);assert.equal(d.actual_energy_ratio,null);});
