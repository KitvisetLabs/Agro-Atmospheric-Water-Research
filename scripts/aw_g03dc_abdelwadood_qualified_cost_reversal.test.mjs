import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dc_abdelwadood_qualified_cost_reversal.json',import.meta.url),'utf8'));
test('AW-G03DC source identity',()=>{assert.equal(d.id,'AW-G03DC');assert.equal(d.source,'https://doi.org/10.1016/j.desal.2026.120949');});
test('AW-G03DC arithmetic and adverse',()=>{assert.ok(d.conditional_cost_full_desert<d.conditional_cost_full_coastal);assert.ok(d.conditional_cost_half_desert>d.conditional_cost_full_coastal);assert.equal(d.actual_qualified_volume,null);});
test('AW-G03DC evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
