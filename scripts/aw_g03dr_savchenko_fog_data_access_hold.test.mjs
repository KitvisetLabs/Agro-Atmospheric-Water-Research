import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dr_savchenko_fog_data_access_hold.json',import.meta.url),'utf8'));
test('AW-G03DR source identity',()=>{assert.equal(d.id,'AW-G03DR');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-G03DR arithmetic and adverse',()=>{assert.equal(d.doi_status,404);assert.equal(d.api_status,404);assert.equal(d.actual_data_license,null);assert.equal(d.actual_paired_rows,null);assert.equal(d.actual_lcow,null);});
test('AW-G03DR evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
