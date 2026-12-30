import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dj_mendoza_mining_water_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DJ source identity',()=>{assert.equal(d.id,'AW-M04DJ');assert.equal(d.source,'https://doi.org/10.3390/app9163278');});
test('AW-M04DJ arithmetic and adverse',()=>{assert.ok(d.other_study_as_lt_mg_l>d.other_rainwater_as_max_mg_l);assert.equal(d.local_air_as_measured,null);assert.equal(d.local_condensate_as_measured,null);});
test('AW-M04DJ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
