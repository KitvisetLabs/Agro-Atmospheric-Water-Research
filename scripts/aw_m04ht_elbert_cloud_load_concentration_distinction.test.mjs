import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ht_elbert_cloud_load_concentration_distinction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S1352-2310(99)00351-9");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.common_ions,d.marine_ions);assert.equal(d.continental_ions-d.common_ions,2);for(const q of d.synthetic)near(q.lwc_kg_m3*q.solute_mol_kg,d.synthetic_load_mol_m3);assert.equal(d.actual_concentration,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
