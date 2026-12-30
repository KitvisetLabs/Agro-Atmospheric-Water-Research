import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dk_cattani_treatment_delivery_scope.json',import.meta.url),'utf8'));
test('AW-M04DK source identity',()=>{assert.equal(d.id,'AW-M04DK');assert.equal(d.source,'https://doi.org/10.3390/app13053094');});
test('AW-M04DK arithmetic and adverse',()=>{assert.equal(d.treatment_present,true);assert.equal(d.table3_paired_microbiology,null);assert.equal(d.actual_qualified_agricultural_l,null);});
test('AW-M04DK evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
