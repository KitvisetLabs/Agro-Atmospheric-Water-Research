import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03db_zhang_mpmh_daily_yield_scope.json',import.meta.url),'utf8'));
test('AW-M03DB control 1',()=>{assert.ok(Math.abs(d.reported_outdoor_daily_yield_g_g/d.reported_lab_daily_yield_g_g-d.conditional_outdoor_lab_ratio)<1e-8);});
test('AW-M03DB control 2',()=>{assert.ok(Math.abs(d.conditional_comparator_g_g*d.reported_comparator_multiple-d.reported_outdoor_daily_yield_g_g)<1e-8);});
test('AW-M03DB control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_same_conditions,null);assert.equal(d.actual_comparator_direct,null);assert.equal(d.actual_qualified_yield,null);});
