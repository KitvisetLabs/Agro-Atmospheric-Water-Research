import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ij_chen_silica_adsorption_heat_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsami.4c09456");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.adsorption_heat_kj_mol[0]/d.water_molar_mass_g/3.6,d.conditional_heat_kwh_kg[0]);near(d.adsorption_heat_kj_mol[1]/d.water_molar_mass_g/3.6,d.conditional_heat_kwh_kg[1]);assert.equal(d.tank_kg,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
