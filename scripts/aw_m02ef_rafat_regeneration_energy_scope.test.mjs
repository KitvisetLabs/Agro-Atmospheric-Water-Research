import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ef_rafat_regeneration_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02EF source identity',()=>{assert.equal(d.id,'AW-M02EF');assert.equal(d.source,'https://doi.org/10.3390/environments12040110');});
test('AW-M02EF arithmetic and adverse',()=>{assert.equal(d.bead_adsorption_reported_h+d.bead_desorption_max_h,d.conditional_cycle_bound_h);assert.equal(24/d.conditional_cycle_bound_h,d.synthetic_cycle_rate_per_day);assert.equal(d.actual_sec,null);});
test('AW-M02EF evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
