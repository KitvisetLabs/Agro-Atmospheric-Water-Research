import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ec_mendoza_model_linear_size_scope.json',import.meta.url),'utf8'));
test('AW-M03EC source identity',()=>{assert.equal(d.id,'AW-M03EC');assert.equal(d.source,'https://doi.org/10.3390/app9163278');});
test('AW-M03EC arithmetic and adverse',()=>{assert.equal(d.jan_power[0],4*d.jan_power[2]);assert.equal(Math.round(d.jan_min25[0]*100),4*Math.round(d.jan_min25[2]*100));assert.ok(d.jan_energy_l_ratio.every(v=>Math.abs(v-d.jan_energy_l_ratio[0])<1e-12));});
test('AW-M03EC evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
