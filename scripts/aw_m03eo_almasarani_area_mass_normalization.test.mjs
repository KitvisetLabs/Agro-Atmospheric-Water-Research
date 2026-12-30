import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03eo_almasarani_area_mass_normalization.json',import.meta.url),'utf8'));
test('AW-M03EO source identity',()=>{assert.equal(d.id,'AW-M03EO');assert.equal(d.source,'https://doi.org/10.3390/en15186834');});
test('AW-M03EO arithmetic and adverse',()=>{assert.equal(d.simulated_ml[0]/d.simulated_ml[1],24/7);assert.equal(d.conditional_ml_m2[0]/d.conditional_ml_m2[1],8/7);assert.equal(d.actual_scaleup,null);});
test('AW-M03EO evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
