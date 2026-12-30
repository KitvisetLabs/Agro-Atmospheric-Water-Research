import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cr_liu_wheel_peak_daily_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02CR control 1',()=>{assert.equal(d.daily_L/d.hours,d.avg_L_h);});
test('AW-M02CR control 2',()=>{assert.ok(Math.abs(d.daily_L*d.SEC-d.conditional_kWh)<1e-8);assert.ok(d.avg_peak_ratio<1);});
test('AW-M02CR control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_peak_min_coincidence,null);});
