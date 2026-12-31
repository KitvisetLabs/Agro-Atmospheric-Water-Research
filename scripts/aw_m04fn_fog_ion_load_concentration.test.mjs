import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fn_fog_ion_load_concentration.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0169809515001350");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.pH[1]-d.pH[0]),316.22776601683796);d.fixture_ion_load_mg_air_m3.forEach((v,i)=>near(v/d.fixture_liquid_L_air_m3[i],d.fixture_concentration_mg_L[i]));assert.equal(d.fixture_ion_load_mg_air_m3[0],d.fixture_ion_load_mg_air_m3[1]);assert.equal(d.accepted_water_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
