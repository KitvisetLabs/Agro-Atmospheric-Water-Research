import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dq_rafat_quality_cobalt_scope.json',import.meta.url),'utf8'));
test('AW-M04DQ source identity',()=>{assert.equal(d.id,'AW-M04DQ');assert.equal(d.source,'https://doi.org/10.3390/environments12040110');});
test('AW-M04DQ arithmetic and adverse',()=>{assert.equal(d.blue_silica_manufacturer_indicator_pct,.005);assert.equal(d.actual_material_leachate,null);assert.equal(d.actual_potability,null);});
test('AW-M04DQ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
