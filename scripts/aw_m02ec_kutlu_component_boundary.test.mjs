import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ec_kutlu_component_boundary.json',import.meta.url),'utf8'));
test('AW-M02EC source identity',()=>{assert.equal(d.id,'AW-M02EC');assert.equal(d.source,'https://doi.org/10.65582/aifsc.2026.015');});
test('AW-M02EC arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_relative_reduction-5/14)<1e-12);assert.ok(d.model_low_compressor_sec[0]<d.model_high_compressor_sec[0]);assert.ok(d.synthetic_low_total>d.synthetic_high_total);});
test('AW-M02EC evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
