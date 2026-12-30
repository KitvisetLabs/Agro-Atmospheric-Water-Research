import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dm_campos_hydrocell_qualified_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DM source identity',()=>{assert.equal(d.id,'AW-G03DM');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-G03DM arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_raw_sec/d.synthetic_accepted_fraction-1.32)<1e-10);assert.equal(d.actual_qualified_lcow,null);});
test('AW-G03DM evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
