import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ef_ajiwiguna_water_qualification_scope.json',import.meta.url),'utf8'));
test('AW-M04EF source identity',()=>{assert.equal(d.id,'AW-M04EF');assert.equal(d.source,'https://doi.org/10.1088/1742-6596/3188/1/012024');});
test('AW-M04EF arithmetic and adverse',()=>{assert.equal(d.reported_run_hours*d.reported_min_repeats,d.conditional_min_run_hours);assert.equal(d.chemical_panel,null);assert.equal(d.microbiological_panel,null);assert.equal(d.qualified_yield,null);});
test('AW-M04EF evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
