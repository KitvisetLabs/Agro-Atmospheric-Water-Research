import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03is_guo_licl_vs_composite_mass_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1039/D4RA02364A");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.g_water_g_licl[3]/d.g_water_g_licl[0],d.salt_normalized_ratio);for(let i=0;i<4;i++)near(d.g_water_g_licl[i]*d.illustrative_salt_mass_fraction,d.conditional_composite_kg_kg[i]);assert.equal(d.actual_finished_water_l,null);assert.equal(d.actual_salt_mass_fraction,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
