import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02el_campos_hydrocell_desorption_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02EL source identity',()=>{assert.equal(d.id,'AW-M02EL');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M02EL arithmetic and adverse',()=>{assert.ok(Math.abs(d.mean_desorption_sec_kwh_l*d.mean_yield_l_day-5.544)<1e-10);assert.equal(d.actual_whole_cycle_kwh,null);});
test('AW-M02EL evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
