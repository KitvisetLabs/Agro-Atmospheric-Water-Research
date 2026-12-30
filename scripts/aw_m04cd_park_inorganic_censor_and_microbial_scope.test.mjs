import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cd_park_inorganic_censor_and_microbial_scope.json',import.meta.url),'utf8'));
test('AW-M04CD control 1',()=>{assert.ok(Math.abs(d.Ti_before_after[1]-d.Ti_before_after[0]-d.conditional_Ti_delta)<1e-8);});
test('AW-M04CD control 2',()=>{assert.ok(Math.abs(d.Li_before_after[1]-d.Li_before_after[0]-d.conditional_Li_delta)<1e-8);assert.equal(d.Al_operator,'<');});
test('AW-M04CD control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_Al_mg_L,null);assert.equal(d.actual_microbiology,null);assert.equal(d.actual_potability,null);});
