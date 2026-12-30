import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01cm_liu_radiative_hybrid_daily_endpoint_scope.json',import.meta.url),'utf8'));
test('AW-M01CM control 1',()=>{assert.ok(Math.abs(d.reported_average_daily_kg_m2/d.reported_outdoor_daily_kg_m2-d.conditional_ratio)<1e-9);});
test('AW-M01CM control 2',()=>{assert.ok(d.conditional_ratio>.8&&d.conditional_ratio<.83);});
test('AW-M01CM control 3',()=>{assert.equal(d.actual_number_days,null);assert.equal(d.actual_dew_share,null);assert.equal(d.accepted,null);});
