import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02es_xu_theory_product_scope.json',import.meta.url),'utf8'));
test('AW-M02ES source identity',()=>{assert.equal(d.id,'AW-M02ES');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M02ES arithmetic and adverse',()=>{assert.ok(Math.abs(d.uptake_g_g*d.fraction_a*d.fraction_b*d.reported_cycles-d.conditional_product)<1e-9);assert.notEqual(d.conditional_product,d.reported_theory_l_kg_day);assert.equal(d.matched_denominator,null);});
test('AW-M02ES evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
