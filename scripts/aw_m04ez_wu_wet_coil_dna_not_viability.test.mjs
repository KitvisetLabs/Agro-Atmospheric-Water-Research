import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ez_wu_wet_coil_dna_not_viability.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S135223101630704X");});
test('source arithmetic and negative controls',()=>{d.wet_deposition_fraction.forEach((v,i)=>near(v-d.dry_deposition_fraction[i],[.37,.32,.46][i]));near(.51/.14,51/14);near(.50/.18,25/9);near(.68/.22,34/11);assert.equal(d.viable_pathogen_count,null);assert.equal(d.qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
