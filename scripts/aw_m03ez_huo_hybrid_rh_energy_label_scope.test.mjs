import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ez_huo_hybrid_rh_energy_label_scope.json',import.meta.url),'utf8'));
test('AW-M03EZ source identity',()=>{assert.equal(d.id,'AW-M03EZ');assert.equal(d.source,'https://doi.org/10.3390/en19020468');});
test('AW-M03EZ arithmetic and adverse',()=>{assert.ok(d.conditional_implied_kw.every(x=>Math.abs(x-d.reference_with_fan_kw)<.01));assert.ok(d.conditional_implied_kw.every(x=>Math.abs(x-d.reference_compressor_kw)>1));assert.equal(d.actual_matched_energy_boundary,null);});
test('AW-M03EZ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
