import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03de_li_mof_cost_assumption_scope.json',import.meta.url),'utf8'));
test('AW-G03DE source identity',()=>{assert.equal(d.id,'AW-G03DE');assert.equal(d.source,'https://doi.org/10.3390/buildings16173477');});
test('AW-G03DE arithmetic and adverse',()=>{assert.deepEqual(d.preliminary_lcow_usd_m3.map(x=>x/1000),d.conditional_usd_l);assert.deepEqual(d.conditional_usd_l.map(x=>x/.5),d.conditional_qualified_cost_usd_l);assert.equal(d.actual_lcow,null);});
test('AW-G03DE evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
