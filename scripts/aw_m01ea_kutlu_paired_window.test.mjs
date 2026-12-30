import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ea_kutlu_paired_window.json',import.meta.url),'utf8'));
test('AW-M01EA source identity',()=>{assert.equal(d.id,'AW-M01EA');assert.equal(d.source,'https://doi.org/10.65582/aifsc.2026.015');});
test('AW-M01EA arithmetic and adverse',()=>{assert.equal(d.device_kwh.reduce((a,b)=>a+b),24.84);assert.ok(Math.abs(d.conditional_pooled_sec-24.84/23.4)<1e-12);assert.notEqual(d.conditional_pooled_sec,d.unweighted_sec);});
test('AW-M01EA evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
