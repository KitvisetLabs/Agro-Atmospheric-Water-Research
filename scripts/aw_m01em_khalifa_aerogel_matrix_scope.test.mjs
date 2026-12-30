import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01em_khalifa_aerogel_matrix_scope.json',import.meta.url),'utf8'));
test('AW-M01EM source identity',()=>{assert.equal(d.id,'AW-M01EM');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M01EM arithmetic and adverse',()=>{assert.ok(d.table5[2]-.005>d.table9_60rh[2]+.005);assert.ok(d.table5[3]-.005>d.table9_60rh[3]+.005);assert.equal(d.actual_matched_matrix,null);});
test('AW-M01EM evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
