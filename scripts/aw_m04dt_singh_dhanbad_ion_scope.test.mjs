import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dt_singh_dhanbad_ion_scope.json',import.meta.url),'utf8'));
test('AW-M04DT source identity',()=>{assert.equal(d.id,'AW-M04DT');assert.equal(d.source,'https://doi.org/10.1080/09593330.2024.2422552');});
test('AW-M04DT arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_sulfate_mg_l-26.4165)<1e-10);assert.equal(d.conditional_nitrate_mg_l,1.8599999999999999);assert.equal(d.actual_potability,null);});
test('AW-M04DT evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
