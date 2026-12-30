import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03et_savchenko_cycle_rank_retention_scope.json',import.meta.url),'utf8'));
test('AW-M03ET source identity',()=>{assert.equal(d.id,'AW-M03ET');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M03ET arithmetic and adverse',()=>{assert.ok(d.first[0]>d.first[1]);assert.ok(d.fifth[0]<d.fifth[1]);assert.ok(d.c18_retention<d.c10_retention&&d.c10_retention<d.c14_retention);assert.equal(d.actual_lifetime,null);});
test('AW-M03ET evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
