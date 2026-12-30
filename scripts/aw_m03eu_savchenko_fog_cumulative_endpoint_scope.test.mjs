import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03eu_savchenko_fog_cumulative_endpoint_scope.json',import.meta.url),'utf8'));
test('AW-M03EU source identity',()=>{assert.equal(d.id,'AW-M03EU');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M03EU arithmetic and adverse',()=>{assert.ok(d.conditional_c18_sum_interval[0]<d.conditional_c10_sum_interval[1]);assert.ok(d.conditional_c10_sum_interval[0]<d.conditional_c18_sum_interval[1]);assert.equal(d.actual_cumulative_mass,null);});
test('AW-M03EU evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
