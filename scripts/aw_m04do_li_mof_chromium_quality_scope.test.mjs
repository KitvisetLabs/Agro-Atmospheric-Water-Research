import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04do_li_mof_chromium_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DO source identity',()=>{assert.equal(d.id,'AW-M04DO');assert.equal(d.source,'https://doi.org/10.3390/buildings16173477');});
test('AW-M04DO arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_linear_kg_day[0]-33.06)<1e-10);assert.ok(d.author_cr_contamination_concern);assert.equal(d.actual_potability,null);});
test('AW-M04DO evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
