import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ej_malik_dew_energy_boundary.json',import.meta.url),'utf8'));
test('AW-M02EJ source identity',()=>{assert.equal(d.id,'AW-M02EJ');assert.equal(d.source,'https://doi.org/10.3390/atmos14121736');});
test('AW-M02EJ arithmetic and adverse',()=>{assert.ok(d.active_chamber_ice_pack&&d.passive_outdoor_radiative);assert.equal(d.conditional_sec_kwh_l,d.synthetic_kwh/d.synthetic_output_l);assert.equal(d.actual_whole_system_energy,null);});
test('AW-M02EJ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
