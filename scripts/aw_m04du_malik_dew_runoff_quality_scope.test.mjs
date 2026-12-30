import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04du_malik_dew_runoff_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DU source identity',()=>{assert.equal(d.id,'AW-M04DU');assert.equal(d.source,'https://doi.org/10.3390/atmos14121736');});
test('AW-M04DU arithmetic and adverse',()=>{assert.ok(d.table1_horizontal_collected_fractions.combined[0]>d.reported_replica_runoff_range[1]);assert.equal(d.actual_matched_outdoor_runoff,null);assert.equal(d.actual_potability,null);});
test('AW-M04DU evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
