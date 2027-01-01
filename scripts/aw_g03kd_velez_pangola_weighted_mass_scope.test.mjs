import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kd_velez_pangola_weighted_mass_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ars.usda.gov/ARSUserFiles/60460000/S9documents/minutes/S9TCM_1980.pdf#page=50");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pangola_green_kg_ha_y*d.pangola_dm_pct/100,d.conditional_product_dry);near(d.conditional_product_dry-d.pangola_dry_kg_ha_y,d.conditional_product_residual);near(d.pangola_dry_kg_ha_y/d.pangola_green_kg_ha_y,.23183584494360723);near(d.pangola_cp_kg_ha_y/d.pangola_dry_kg_ha_y,.11610318466129757);assert.equal(d.water_applied_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
