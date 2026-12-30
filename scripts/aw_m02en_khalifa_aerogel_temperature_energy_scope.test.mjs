import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02en_khalifa_aerogel_temperature_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02EN source identity',()=>{assert.equal(d.id,'AW-M02EN');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M02EN arithmetic and adverse',()=>{assert.ok(d.reported_yield_l_kg[1]<d.reported_yield_l_kg[0]);assert.ok(Math.abs(d.ratio_80_over_70-.4564102564102564)<1e-12);assert.equal(d.actual_whole_device_sec,null);});
test('AW-M02EN evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
