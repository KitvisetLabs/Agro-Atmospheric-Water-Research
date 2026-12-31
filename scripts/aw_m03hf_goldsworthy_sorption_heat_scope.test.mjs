import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hf_goldsworthy_sorption_heat_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1387181114002340");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.source_heat_factor.forEach((v,i)=>{near(v*d.synthetic_vaporization_kj_kg,d.conditional_sorption_heat_kj_kg[i]);near(d.conditional_sorption_heat_kj_kg[i]/3600,d.conditional_kwh_kg[i])});assert.equal(d.actual_regeneration_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
