import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03if_vu_gelatin_desorption_vs_collection.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adfm.76903");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.desorption_L_m2_day/24,.1125);near(d.desorption_L_m2_day/d.uptake_gg,2.7/.92);assert.equal(d.material_loading,null);assert.equal(d.actual_liquid,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
