import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cu_zheng_cycle_equilibrium_duration_scope.json',import.meta.url),'utf8'));
test('AW-M03CU control 1',()=>{assert.equal(d.reported_cycles*d.reported_sorption_min/60,d.conditional_nominal_sorption_hours);});
test('AW-M03CU control 2',()=>{assert.equal(d.reported_sorption_min/60/d.reported_equilibrium_time_lower_h,d.conditional_ratio_upper_bound);});
test('AW-M03CU control 3',()=>{assert.equal(d.actual_field_lifetime,null);assert.equal(d.actual_full_equilibrium_retention,null);assert.equal(d.accepted,null);});
