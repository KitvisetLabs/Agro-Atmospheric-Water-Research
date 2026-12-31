import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03id_naghavi_mof_unmatched_endpoints.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03ID");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s11356-026-38348-w");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.Al_fumarate_gg/d.MOF801_gg,278/247);near(d.regeneration_C_approx-d.MOF801_C,60);near(d.regeneration_C_approx-d.Al_fumarate_C,55);assert.ok(d.Al_fumarate_RH!==d.MOF801_RH);assert.equal(d.measured_liquid,null);assert.equal(d.measured_total_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
