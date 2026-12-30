import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02er_xu_polyampholyte_field_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02ER source identity',()=>{assert.equal(d.id,'AW-M02ER');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M02ER arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_day_energy_kwh-7.47166)<1e-10);assert.ok(Math.abs(d.conditional_device_volume_m3-1.162/4.98)<1e-12);assert.equal(d.actual_energy_submeter_rows,null);});
test('AW-M02ER evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
