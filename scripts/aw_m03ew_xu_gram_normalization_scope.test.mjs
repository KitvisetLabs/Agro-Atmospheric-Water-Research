import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ew_xu_gram_normalization_scope.json',import.meta.url),'utf8'));
test('AW-M03EW source identity',()=>{assert.equal(d.id,'AW-M03EW');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M03EW arithmetic and adverse',()=>{assert.ok(d.water_g.every((w,i)=>Math.abs(w/d.sample_g-d.reported_l_kg_day[i])<.011));assert.ok(Math.abs(d.indoor_g/d.sample_g-d.conditional_indoor_g_g)<1e-9);assert.equal(d.field_transfer,null);});
test('AW-M03EW evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
