import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dv_almasarani_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DV source identity',()=>{assert.equal(d.id,'AW-M04DV');assert.equal(d.source,'https://doi.org/10.3390/en15186834');});
test('AW-M04DV arithmetic and adverse',()=>{assert.equal(d.reported_measurement_uncertainty_pct,3.5);assert.equal(d.potable,null);assert.equal(d.measured_condensate_chemistry,null);});
test('AW-M04DV evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
