import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01iy_azad_mesh_control_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1088/1748-3190/10/1/016004");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.mesh_superhydrophilic_vs_untreated/d.mesh_superhydrophilic_vs_hydrophobic,d.conditional_hydrophobic_vs_untreated);assert.ok(d.replica_microstructured_vs_smooth[0]<d.replica_microstructured_vs_smooth[1]);assert.equal(d.actual_absolute_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
