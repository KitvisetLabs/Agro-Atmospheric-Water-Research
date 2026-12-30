import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dw_campos_hydrocell_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DW source identity',()=>{assert.equal(d.id,'AW-M04DW');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-M04DW arithmetic and adverse',()=>{assert.equal(d.reported_conductivity_upper_us_cm,2);assert.equal(d.full_panel_retrieved,false);assert.equal(d.actual_local_potable,null);});
test('AW-M04DW evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
