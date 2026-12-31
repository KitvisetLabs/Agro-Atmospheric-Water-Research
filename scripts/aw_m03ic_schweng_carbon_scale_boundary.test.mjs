import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ic_schweng_carbon_scale_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ucrisportal.univie.ac.at/en/publications/scalable-sulfonated-activated-carbons-as-high-capacity-sorbents-f-2/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.scale_kg*d.uptake_30RH_gg,.448);near(d.scale_kg*d.total_gg_lower_bound,2.24);assert.equal(d.total_bound_strict,true);assert.equal(d.liquid_yield,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
