import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02dy_mendoza_psh_compressor_scope.json',import.meta.url),'utf8'));
test('AW-M02DY source identity',()=>{assert.equal(d.id,'AW-M02DY');assert.equal(d.source,'https://doi.org/10.3390/app9163278');});
test('AW-M02DY arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_energy_jan-d.power_kw*d.psh_jan)<1e-12);assert.ok(Math.abs(d.conditional_sec_aug-d.conditional_energy_aug/d.yield_aug)<1e-12);assert.ok(d.conditional_sec_jan>d.conditional_sec_aug);});
test('AW-M02DY evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
