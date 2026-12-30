import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ed_rafat_coating_uptake_scope.json',import.meta.url),'utf8'));
test('AW-M01ED source identity',()=>{assert.equal(d.id,'AW-M01ED');assert.equal(d.source,'https://doi.org/10.3390/environments12040110');});
test('AW-M01ED arithmetic and adverse',()=>{assert.equal(d.abstract_coated_gg/d.abstract_bead_gg,d.conditional_ratio);assert.ok(d.body_coated_gg[1]<d.body_commercial_gg);assert.equal(d.matched_cycle_denominator,null);});
test('AW-M01ED evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
