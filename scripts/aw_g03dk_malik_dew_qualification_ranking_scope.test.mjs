import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dk_malik_dew_qualification_ranking_scope.json',import.meta.url),'utf8'));
test('AW-G03DK source identity',()=>{assert.equal(d.id,'AW-G03DK');assert.equal(d.source,'https://doi.org/10.3390/atmos14121736');});
test('AW-G03DK arithmetic and adverse',()=>{assert.ok(d.field_harvested_l_m2[0]>d.field_harvested_l_m2[1]);assert.ok(d.conditional_collected[0]<d.conditional_collected[1]);assert.equal(d.actual_lcow,null);});
test('AW-G03DK evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
