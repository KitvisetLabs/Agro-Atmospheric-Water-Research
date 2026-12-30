import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cp_zheng_desorption_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02CP control 1',()=>{assert.ok(Math.abs(d.conditional_constant_incident_Wh_m2-133.333333333)<1e-8);});
test('AW-M02CP control 2',()=>{assert.equal(d.reported_release_fraction_lower_bound,.9);assert.equal(d.actual_collection_efficiency,null);});
test('AW-M02CP control 3',()=>{assert.equal(d.actual_SEC,null);assert.equal(d.actual_integrated_energy,null);assert.equal(d.accepted,null);});
