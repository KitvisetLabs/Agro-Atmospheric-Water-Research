import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dx_campos_hydrocell_pdf_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DX source identity',()=>{assert.equal(d.id,'AW-M04DX');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M04DX arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_as_n_mg_l-.07411764705882353)<1e-12);assert.equal(d.full_detection_limits,null);assert.equal(d.actual_local_potable,null);});
test('AW-M04DX evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
