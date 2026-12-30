import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dd_kutlu_cost_qualified_reversal.json',import.meta.url),'utf8'));
test('AW-G03DD source identity',()=>{assert.equal(d.id,'AW-G03DD');assert.equal(d.source,'https://doi.org/10.65582/aifsc.2026.015');});
test('AW-G03DD arithmetic and adverse',()=>{assert.ok(d.conditional_outdoor_energy_cost[0]<d.conditional_indoor_energy_cost[0]);assert.ok(d.synthetic_outdoor_cost>d.synthetic_indoor_cost);assert.equal(d.actual_lcow,null);});
test('AW-G03DD evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
