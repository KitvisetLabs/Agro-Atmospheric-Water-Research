import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ej_campos_hydrocell_pilot_scope.json',import.meta.url),'utf8'));
test('AW-M01EJ source identity',()=>{assert.equal(d.id,'AW-M01EJ');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M01EJ arithmetic and adverse',()=>{assert.ok(Math.abs(d.measurement_days*d.mean_yield_l_day-442.4)<1e-10);assert.equal(d.actual_cumulative_l,null);});
test('AW-M01EJ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
