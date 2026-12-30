import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ei_almasarani_sorption_collection_scope.json',import.meta.url),'utf8'));
test('AW-M01EI source identity',()=>{assert.equal(d.id,'AW-M01EI');assert.equal(d.source,'https://doi.org/10.3390/en15186834');});
test('AW-M01EI arithmetic and adverse',()=>{assert.equal(d.simulated_desorbed_ml_day*.5,185);assert.equal(d.actual_collected_ml,null);});
test('AW-M01EI evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
