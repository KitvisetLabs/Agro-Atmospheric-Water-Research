import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ee_lin_fog_energy_system_scope.json',import.meta.url),'utf8'));
test('AW-M02EE source identity',()=>{assert.equal(d.id,'AW-M02EE');assert.equal(d.source,'https://doi.org/10.3390/biomimetics10030143');});
test('AW-M02EE arithmetic and adverse',()=>{assert.ok(Math.abs(d.synthetic_sec_kwh_l-4/3)<1e-12);assert.equal(d.actual_whole_system_sec,null);assert.equal(d.source_energy_reported,null);});
test('AW-M02EE evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
