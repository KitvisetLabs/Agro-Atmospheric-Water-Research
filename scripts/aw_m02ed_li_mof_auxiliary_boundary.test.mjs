import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ed_li_mof_auxiliary_boundary.json',import.meta.url),'utf8'));
test('AW-M02ED source identity',()=>{assert.equal(d.id,'AW-M02ED');assert.equal(d.source,'https://doi.org/10.3390/buildings16173477');});
test('AW-M02ED arithmetic and adverse',()=>{assert.equal(d.conditional_kwh_l[3],.00636);assert.ok(d.conditional_reduction_60_vs70>.57);assert.ok(Math.abs(d.conditional_yield_loss-.2)<1e-12);});
test('AW-M02ED evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
