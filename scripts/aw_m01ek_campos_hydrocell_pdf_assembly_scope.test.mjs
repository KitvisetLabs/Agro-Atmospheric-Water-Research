import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ek_campos_hydrocell_pdf_assembly_scope.json',import.meta.url),'utf8'));
test('AW-M01EK source identity',()=>{assert.equal(d.id,'AW-M01EK');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M01EK arithmetic and adverse',()=>{assert.equal(d.desorbing_units+d.adsorbing_units,d.configuration_parallel_units);assert.notEqual(d.measured_assembly_count,d.configuration_parallel_units);assert.equal(d.source_group_identity,null);});
test('AW-M01EK evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
