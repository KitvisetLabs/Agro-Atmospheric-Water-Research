import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01dx_cattani_dubai_measured_pooled_scope.json',import.meta.url),'utf8'));
test('AW-M01DX source identity',()=>{assert.equal(d.id,'AW-M01DX');assert.equal(d.source,'https://doi.org/10.3390/app13053094');});
test('AW-M01DX arithmetic and adverse',()=>{assert.equal(d.water_l.reduce((a,b)=>a+b,0),d.total_l);assert.equal(d.energy_kwh.reduce((a,b)=>a+b,0),d.total_kwh);assert.ok(d.mean_daily_sec>d.pooled_sec);});
test('AW-M01DX evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
