import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jg_xu_silica_lattice_rate_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adfm.202402671");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.material_sorption_g_g/(d.material_minutes/60),d.conditional_average_g_g_h);assert.equal(d.area_basis_transfer,null);assert.equal(d.actual_qualified_kg,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
