import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ea_savchenko_surface_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04EA source identity',()=>{assert.equal(d.id,'AW-M04EA');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M04EA arithmetic and adverse',()=>{assert.ok(Math.abs(d.c18_contact_fifth_deg-d.c18_contact_first_deg-d.conditional_difference_deg)<1e-10);assert.equal(d.chemical_cause_proven,false);assert.equal(d.actual_potability,null);});
test('AW-M04EA evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
