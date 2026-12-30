import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01eh_malik_dew_field_reference_scope.json',import.meta.url),'utf8'));
test('AW-M01EH source identity',()=>{assert.equal(d.id,'AW-M01EH');assert.equal(d.source,'https://doi.org/10.3390/atmos14121736');});
test('AW-M01EH arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_combined_flat_ratio-1.0609756097560976)<1e-12);assert.ok(d.conditional_combined_spine_ratio<1.006);assert.equal(d.actual_annual_yield,null);});
test('AW-M01EH evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
