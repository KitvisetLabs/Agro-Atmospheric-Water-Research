import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ed_xu_quality_sample_scope.json',import.meta.url),'utf8'));
test('AW-M04ED source identity',()=>{assert.equal(d.id,'AW-M04ED');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M04ED arithmetic and adverse',()=>{assert.equal(d.field_lithium_ppm,null);assert.equal(d.field_microbiology,null);assert.equal(d.qualified_field_l_day,null);});
test('AW-M04ED evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
