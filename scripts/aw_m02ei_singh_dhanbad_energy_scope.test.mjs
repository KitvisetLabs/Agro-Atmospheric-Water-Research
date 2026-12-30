import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ei_singh_dhanbad_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02EI source identity',()=>{assert.equal(d.id,'AW-M02EI');assert.equal(d.source,'https://doi.org/10.1080/09593330.2024.2422552');});
test('AW-M02EI arithmetic and adverse',()=>{assert.equal(d.synthetic_energy_kwh/d.synthetic_yield_l,d.conditional_sec_kwh_l);assert.equal(d.actual_energy_kwh,null);assert.equal(d.actual_collection_l,null);});
test('AW-M02EI evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
