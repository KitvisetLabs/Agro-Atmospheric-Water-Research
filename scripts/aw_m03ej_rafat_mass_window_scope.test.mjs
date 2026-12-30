import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ej_rafat_mass_window_scope.json',import.meta.url),'utf8'));
test('AW-M03EJ source identity',()=>{assert.equal(d.id,'AW-M03EJ');assert.equal(d.source,'https://doi.org/10.3390/environments12040110');});
test('AW-M03EJ arithmetic and adverse',()=>{assert.deepEqual(d.conditional_powder_total_vs_bead,d.conditional_powder_uptake_fraction.map(x=>x*d.powder_loaded_g/d.bead_loaded_g));assert.equal(d.actual_durability_yield,null);assert.notDeepEqual(d.coated_loaded_range_first,d.coated_loaded_range_later);});
test('AW-M03EJ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
