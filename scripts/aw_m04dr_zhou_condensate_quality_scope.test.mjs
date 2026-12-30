import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dr_zhou_condensate_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DR source identity',()=>{assert.equal(d.id,'AW-M04DR');assert.equal(d.source,'https://doi.org/10.3390/su16146193');});
test('AW-M04DR arithmetic and adverse',()=>{assert.equal(d.reported_measured_kg_h/d.conditional_conversion_kg_l_assumed,d.conditional_l_h);assert.equal(d.actual_chemical_assay,null);assert.equal(d.actual_potability,null);});
test('AW-M04DR evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
