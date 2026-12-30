import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dl_almasarani_lcow_ranking_scope.json',import.meta.url),'utf8'));
test('AW-G03DL source identity',()=>{assert.equal(d.id,'AW-G03DL');assert.equal(d.source,'https://doi.org/10.3390/en15186834');});
test('AW-G03DL arithmetic and adverse',()=>{assert.equal(d.simulated_ml[0]*d.synthetic_recovery[0],432);assert.equal(d.simulated_ml[1]*d.synthetic_recovery[1],504);assert.ok(d.synthetic_delivered_ml[0]<d.synthetic_delivered_ml[1]);assert.equal(d.actual_lcow,null);});
test('AW-G03DL evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
