import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ig_zhu_triboelectric_input_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsami.5c16703");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.active_kg_m2_h/(1+d.increase_pct/100),d.passive_inferred_kg_m2_h);assert.ok(d.mechanical_activation);assert.equal(d.full_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
