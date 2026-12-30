import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01db_wu_seasonal_evaporation_scope.json',import.meta.url),'utf8'));
test('AW-M01DB control 1',()=>{assert.ok(Math.abs(d.reported_outdoor_winter_evap_kg_m2_h/d.reported_one_sun_evap_kg_m2_h-d.conditional_rate_ratio)<1e-8);});
test('AW-M01DB control 2',()=>{assert.ok(Math.abs(d.reported_outdoor_winter_efficiency/d.reported_one_sun_efficiency-d.conditional_efficiency_ratio)<1e-8);assert.notEqual(d.conditional_rate_ratio,d.conditional_efficiency_ratio);});
test('AW-M01DB control 3',()=>{assert.equal(d.actual_air_only_input,null);assert.equal(d.actual_recovered_liquid,null);assert.equal(d.actual_field_lifetime,null);assert.equal(d.accepted,null);});
