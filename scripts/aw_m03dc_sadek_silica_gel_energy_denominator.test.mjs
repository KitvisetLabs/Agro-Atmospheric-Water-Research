import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03dc_sadek_silica_gel_energy_denominator.json',import.meta.url),'utf8'));
test('AW-M03DC control 1',()=>{assert.ok(Math.abs(d.reported_productivity_kg_water_per_kg_silica_day*d.reported_SEC_kWh_kg_water-d.conditional_energy_kWh_per_kg_silica_day)<1e-8);});
test('AW-M03DC control 2',()=>{assert.ok(d.reported_thermal_efficiency>0&&d.reported_thermal_efficiency<1);assert.equal(d.actual_energy_boundary,null);});
test('AW-M03DC control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_sorbent_mass,null);assert.equal(d.actual_energy_boundary,null);assert.equal(d.actual_qualified_yield,null);});
