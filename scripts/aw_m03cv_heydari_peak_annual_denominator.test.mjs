import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cv_heydari_peak_annual_denominator.json',import.meta.url),'utf8'));
test('AW-M03CV control 1',()=>{assert.ok(Math.abs(d.conditional_full_year_L-d.reported_economic_annual_L)<.1);});
test('AW-M03CV control 2',()=>{assert.ok(Math.abs(d.synthetic_half_duty_L*2-d.conditional_full_year_L)<1e-8);});
test('AW-M03CV control 3',()=>{assert.equal(d.actual_annual_observed,null);assert.equal(d.actual_accepted_volume,null);assert.equal(d.accepted,null);});
