import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dj_singh_dhanbad_qualified_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DJ source identity',()=>{assert.equal(d.id,'AW-G03DJ');assert.equal(d.source,'https://doi.org/10.1080/09593330.2024.2422552');});
test('AW-G03DJ arithmetic and adverse',()=>{assert.equal(d.conditional_indices[1]/d.conditional_indices[0],2);assert.equal(d.actual_lcow,null);assert.equal(d.actual_qualified_volume,null);});
test('AW-G03DJ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
