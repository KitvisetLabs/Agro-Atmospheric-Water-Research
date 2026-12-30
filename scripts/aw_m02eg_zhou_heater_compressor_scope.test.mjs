import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02eg_zhou_heater_compressor_scope.json',import.meta.url),'utf8'));
test('AW-M02EG source identity',()=>{assert.equal(d.id,'AW-M02EG');assert.equal(d.source,'https://doi.org/10.3390/su16146193');});
test('AW-M02EG arithmetic and adverse',()=>{assert.equal(Number(d.conditional_efficiency.toFixed(2)),.27);assert.ok(d.conditional_efficiency>d.conditional_wrong_cooling_capacity);assert.equal(d.actual_whole_device_energy,null);});
test('AW-M02EG evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
