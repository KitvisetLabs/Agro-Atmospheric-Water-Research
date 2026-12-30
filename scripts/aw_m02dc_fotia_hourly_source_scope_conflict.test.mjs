import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02dc_fotia_hourly_source_scope_conflict.json',import.meta.url),'utf8'));
test('AW-M02DC control 1',()=>{assert.equal(d.reported_table3_30_70_kg_kg_hour/d.reported_table2_30_70_kg_kg_hour,d.conditional_literal_ratio);});
test('AW-M02DC control 2',()=>{assert.notEqual(d.reported_test_sorbent_kg_abstract,d.reported_test_sorbent_kg_conclusion_approx);assert.ok(d.reported_thermal_SEC_kWh_L[0]<d.reported_thermal_SEC_kWh_L[1]);});
test('AW-M02DC control 3',()=>{assert.equal(d.actual_same_cycle_scope,null);assert.equal(d.actual_condensate,null);assert.equal(d.actual_auxiliary_energy,null);assert.equal(d.accepted,null);});
