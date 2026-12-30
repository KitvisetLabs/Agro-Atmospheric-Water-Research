import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03de_xu_hphm_material_energy_scope.json',import.meta.url),'utf8'));
test('AW-M03DE control 1',()=>{assert.ok(Math.abs(d.reported_field_daily_L/d.reported_field_sorbent_kg-d.reported_field_specific_L_kg_day)<.005);});
test('AW-M03DE control 2',()=>{assert.ok(Math.abs(d.reported_SEC_kWh_L*d.reported_field_daily_L-d.conditional_field_energy_kWh_day)<1e-8);assert.ok(Math.abs(d.reported_material_cost_USD_kg*d.reported_field_sorbent_kg-d.conditional_material_cost_USD)<1e-8);assert.notEqual(d.reported_RH_abstract_pct,d.reported_RH_body_pct);});
test('AW-M03DE control 3',()=>{assert.equal(d.actual_material_life,null);assert.equal(d.actual_full_paid_LCOW,null);assert.equal(d.actual_qualified_water,null);assert.equal(d.accepted,null);});
