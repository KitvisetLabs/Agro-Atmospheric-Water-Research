import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hp_asif_fog_molar_equivalent_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/atmos13091376");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sulfate_ppm/d.sulfate_g_mol/(d.nitrate_ppm/d.nitrate_g_mol),d.ratio_of_means_molar);near(2*d.ratio_of_means_molar,d.ratio_of_means_equivalent);assert.equal(d.collected_n-d.figure3_n,4);assert.equal(d.nh4_measured,false);assert.equal(d.qualification,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
