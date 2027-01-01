import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jf_sorption_correction_unit_audit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://crossmark.crossref.org/dialog/?doi=10.1038%2Fs44221-023-00150-0");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.incorrect_seconds/d.correct_seconds,d.conditional_ratio);assert.equal(d.incorrect_time_unit,'h');assert.equal(d.corrected_time_unit,'min');assert.equal(d.actual_elapsed_seconds,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
