import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ds_larocco_quality_chamber_scope.json',import.meta.url),'utf8'));
test('AW-M04DS source identity',()=>{assert.equal(d.id,'AW-M04DS');assert.equal(d.source,'https://doi.org/10.3390/technologies12100178');});
test('AW-M04DS arithmetic and adverse',()=>{assert.ok(d.humidifier_source_reported);assert.equal(d.actual_qualified_water,null);assert.equal(d.actual_potability,null);});
test('AW-M04DS evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
