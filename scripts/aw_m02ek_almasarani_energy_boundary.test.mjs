import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ek_almasarani_energy_boundary.json',import.meta.url),'utf8'));
test('AW-M02EK source identity',()=>{assert.equal(d.id,'AW-M02EK');assert.equal(d.source,'https://doi.org/10.3390/en15186834');});
test('AW-M02EK arithmetic and adverse',()=>{assert.ok(Math.abs(d.pde_desorption_mae_pct/d.empirical_desorption_mae_pct-2.056179775280899)<1e-12);assert.equal(d.whole_device_kwh,null);});
test('AW-M02EK evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
