import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ep_campos_hydrocell_assembly_scope.json',import.meta.url),'utf8'));
test('AW-M03EP source identity',()=>{assert.equal(d.id,'AW-M03EP');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M03EP arithmetic and adverse',()=>{assert.equal(d.reported_mass_g[1]/d.reported_mass_g[0],1.2);assert.notEqual(d.body_assembly_count,d.reported_group_count_if_all_letters);assert.equal(d.actual_group_mapping,null);});
test('AW-M03EP evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
