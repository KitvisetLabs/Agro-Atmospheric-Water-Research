import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fa_inbar_aerosol_median_ion_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0048969721030114");});
test('source arithmetic and negative controls',()=>{near(d.Na_median_ug_L/d.Cl_median_ug_L,.575);near((d.Na_median_ug_L/d.Na_molar_g_mol)/(d.Cl_median_ug_L/d.Cl_molar_g_mol),(69/22.98977)/(120/35.45));near(d.Ca_dust_median_ug_L/1000,.9);assert.equal(d.local_qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
