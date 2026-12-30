import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03ca_aloraini_fixed_baseline_scope.json',import.meta.url),'utf8'));
test('AW-G03CA control 1',()=>{assert.ok(Math.abs((d.reported_dynamic_model_L-Math.max(...d.reported_fixed_model_L))/Math.max(...d.reported_fixed_model_L)-d.conditional_gain_over_best_fixed)<1e-8);});
test('AW-G03CA control 2',()=>{assert.ok(Math.abs((d.reported_dynamic_model_L-d.reported_fixed_model_L.at(-1))/d.reported_fixed_model_L.at(-1)-d.conditional_gain_over_nameplate_fixed)<1e-8);assert.ok(Math.abs(d.reported_usable_energy_kWh/(d.assumed_dod*d.assumed_rte*d.assumed_eol_capacity)-d.conditional_nominal_eol_kWh)<1e-8);});
test('AW-G03CA control 3',()=>{assert.equal(d.actual_machine_gain,null);assert.equal(d.actual_cost,null);assert.equal(d.accepted,null);});
