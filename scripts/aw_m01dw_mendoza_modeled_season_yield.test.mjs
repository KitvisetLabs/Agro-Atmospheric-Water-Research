import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01dw_mendoza_modeled_season_yield.json',import.meta.url),'utf8'));
test('AW-M01DW source identity',()=>{assert.equal(d.id,'AW-M01DW');assert.equal(d.source,'https://doi.org/10.3390/app9163278');});
test('AW-M01DW arithmetic and adverse',()=>{assert.equal(Math.round(d.jan_full_min25*100),4*Math.round(d.jan_quarter_min25*100));assert.ok(Math.abs(d.aug_full_max75/4-d.aug_quarter_max75)<.01);assert.notEqual(d.aug_quarter_max75,d.abstract_aug_low);});
test('AW-M01DW evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
