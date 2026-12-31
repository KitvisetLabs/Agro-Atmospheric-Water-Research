import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hd_ansari_condensate_allocation_not_capture.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jenvman.2023.119917");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.acw50_biomass_g_l/d.bg11_biomass_g_l,d.ratio);near(d.lipid_mg_l_d+d.protein_mg_l_d+d.carbohydrate_mg_l_d,d.conditional_sum_mg_l_d);assert.ok(d.ratio<1);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
