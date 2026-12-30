import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ep_savchenko_artificial_fog_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02EP source identity',()=>{assert.equal(d.id,'AW-M02EP');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M02EP arithmetic and adverse',()=>{assert.equal(d.specimens_per_surface*d.cycles*d.cycle_h,15);assert.equal(d.specimens_per_surface,3);assert.equal(d.actual_matched_whole_energy,null);});
test('AW-M02EP evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
