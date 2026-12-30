import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cs_liu_wheel_thermal_efficiency_scope.json',import.meta.url),'utf8'));
test('AW-M02CS control 1',()=>{assert.ok(Math.abs(d.reported_SEC*d.reported_efficiency-d.conditional_numerator_kWh_L)<1e-8);});
test('AW-M02CS control 2',()=>{assert.ok(Math.abs(d.reported_daily_L*d.conditional_numerator_kWh_L-d.conditional_day_numerator_kWh)<1e-8);});
test('AW-M02CS control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_efficiency_denominator,null);assert.equal(d.actual_electric_thermal_split,null);});
