import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01en_savchenko_fog_unit_scope.json',import.meta.url),'utf8'));
test('AW-M01EN source identity',()=>{assert.equal(d.id,'AW-M01EN');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M01EN arithmetic and adverse',()=>{assert.ok(Math.abs(d.initial_c18_mg_cm2_h*.01-d.conditional_c18_kg_m2_h)<1e-12);assert.ok(d.conditional_ratio>2.5);assert.equal(d.actual_incident_capture_fraction,null);});
test('AW-M01EN evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
