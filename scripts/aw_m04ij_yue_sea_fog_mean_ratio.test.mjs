import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ij_yue_sea_fog_mean_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s00376-013-3059-2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cation_ueq_l/d.anion_ueq_l,d.ratio_of_means);near((d.anion_ueq_l-d.cation_ueq_l)/(d.anion_ueq_l+d.cation_ueq_l)*100,d.balance_of_means_pct);assert.ok(d.ratio_of_means!==d.reported_mean_ratio);assert.ok(d.balance_of_means_pct!==d.reported_mean_balance_pct);assert.equal(d.qualified_tank,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
