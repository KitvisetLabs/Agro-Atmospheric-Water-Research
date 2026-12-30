import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dg_rafat_conditional_system_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DG source identity',()=>{assert.equal(d.id,'AW-G03DG');assert.equal(d.source,'https://doi.org/10.3390/environments12040110');});
test('AW-G03DG arithmetic and adverse',()=>{assert.ok(d.material_abstract_ratio>1);assert.ok(d.synthetic_coated_usable<d.synthetic_bead_usable);assert.equal(d.actual_lcow,null);});
test('AW-G03DG evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
