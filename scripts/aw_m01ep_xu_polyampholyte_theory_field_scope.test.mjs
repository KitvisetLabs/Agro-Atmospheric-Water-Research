import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ep_xu_polyampholyte_theory_field_scope.json',import.meta.url),'utf8'));
test('AW-M01EP source identity',()=>{assert.equal(d.id,'AW-M01EP');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M01EP arithmetic and adverse',()=>{assert.ok(d.gram_test_l_kg_day[0]>d.theory_l_kg_day[0]);assert.ok(d.gram_test_l_kg_day[1]>d.theory_l_kg_day[1]);assert.ok(d.gram_test_l_kg_day[2]<d.theory_l_kg_day[2]);assert.equal(d.actual_same_condition_recovery,null);});
test('AW-M01EP evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
