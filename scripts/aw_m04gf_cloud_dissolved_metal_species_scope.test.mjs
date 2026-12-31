import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gf_cloud_dissolved_metal_species_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S1352-2310(96)00080-5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.fe_nm[i]*d.fe_molar_g_mol/1e6,d.fe_mg_l[i]);near(d.cu_nm[i]*d.cu_molar_g_mol/1e6,d.cu_mg_l[i]);}near(d.fe_mg_l[1]*d.day_ferrous_fraction_gt,d.conditional_fe2_at_max_mg_l_gt);assert.equal(d.actual_paired_fe2,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
