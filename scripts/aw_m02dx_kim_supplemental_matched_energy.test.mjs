import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02dx_kim_supplemental_matched_energy.json',import.meta.url),'utf8'));
test('AW-M02DX source identity',()=>{assert.equal(d.id,'AW-M02DX');assert.equal(d.source,'https://doi.org/10.3390/su182111185');});
test('AW-M02DX arithmetic and adverse',()=>{assert.ok(Math.abs(d.ratio_normalized-d.printed_pooled_sec)<.01);assert.ok(d.naive_day1_denominator<d.ratio_normalized);assert.equal(d.day1_kwh,null);});
test('AW-M02DX evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
