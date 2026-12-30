import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01el_khalifa_aerogel_two_batch_scope.json',import.meta.url),'utf8'));
test('AW-M01EL source identity',()=>{assert.equal(d.id,'AW-M01EL');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M01EL arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_cycle_l_kg/d.assumed_capacity_l_kg-d.conditional_recovery_ratio)<1e-12);assert.ok(d.reported_cycle_l_kg/d.reported_equilibrium_g_g>1);assert.equal(d.actual_paired_recovery,null);});
test('AW-M01EL evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
