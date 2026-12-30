import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cu_kord_dew_event_denominator_scope.json',import.meta.url),'utf8'));
test('AW-M01CU control 1',()=>{assert.equal(d.era5_simulated_days-d.observed_dew_days,d.conditional_era_excess);assert.equal(d.local_simulated_days-d.observed_dew_days,d.conditional_local_excess);});
test('AW-M01CU control 2',()=>{assert.ok(d.conditional_era_count_ratio>d.conditional_local_count_ratio&&d.conditional_local_count_ratio>1);});
test('AW-M01CU control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_joint_event_count,null);assert.equal(d.actual_daily_harvest_match,null);});
