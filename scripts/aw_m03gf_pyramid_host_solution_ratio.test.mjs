import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gf_pyramid_host_solution_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0960148106000462");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.host_solution_kg[0]/d.host_solution_kg[1],1.125);near((1+d.reported_cloth_gain_fraction)*d.host_solution_kg[1]/d.host_solution_kg[0],d.conditional_per_loaded_kg_ratio);assert.ok(d.conditional_per_loaded_kg_ratio<1);assert.equal(d.actual_salt_loss,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
