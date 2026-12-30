import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ec_xu_polyampholyte_lithium_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04EC source identity',()=>{assert.equal(d.id,'AW-M04EC');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M04EC arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_ratio-4/15)<1e-12);assert.equal(d.actual_field_full_panel,null);assert.equal(d.actual_local_potability,null);});
test('AW-M04EC evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
