import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04eh_hassan_mini_tec_quality_date_scope.json',import.meta.url),'utf8'));
test('AW-M04EH source identity',()=>{assert.equal(d.id,'AW-M04EH');assert.equal(d.source,'https://doi.org/10.1088/1755-1315/1238/1/012013');});
test('AW-M04EH arithmetic and adverse',()=>{assert.notEqual(d.quality_date,d.max_yield_date);assert.equal(d.cod_detection_limit,null);assert.equal(d.qualified_output,null);});
test('AW-M04EH evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
