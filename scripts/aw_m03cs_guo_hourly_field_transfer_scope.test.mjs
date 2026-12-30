import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cs_guo_hourly_field_transfer_scope.json',import.meta.url),'utf8'));
test('AW-M03CS control 1',()=>{assert.ok(Math.abs(d.reported_hourly_L_m2[0]*24-d.conditional_24h_L_m2[0])<1e-9);});
test('AW-M03CS control 2',()=>{assert.ok(Math.abs(d.reported_hourly_L_m2[1]*24-d.conditional_24h_L_m2[1])<1e-9);});
test('AW-M03CS control 3',()=>{assert.equal(d.actual_matched_hours,null);assert.equal(d.actual_field_to_lab_efficiency,null);assert.equal(d.accepted,null);});
