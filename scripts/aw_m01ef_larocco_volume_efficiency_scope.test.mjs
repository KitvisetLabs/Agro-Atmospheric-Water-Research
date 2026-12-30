import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ef_larocco_volume_efficiency_scope.json',import.meta.url),'utf8'));
test('AW-M01EF source identity',()=>{assert.equal(d.id,'AW-M01EF');assert.equal(d.source,'https://doi.org/10.3390/technologies12100178');});
test('AW-M01EF arithmetic and adverse',()=>{assert.ok(d.conditional_volume_ratio<1);assert.ok(d.conditional_efficiency_ratio>1);assert.equal(d.actual_annual_yield,null);});
test('AW-M01EF evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
