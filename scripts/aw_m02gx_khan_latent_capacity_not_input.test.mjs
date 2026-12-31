import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gx_khan_latent_capacity_not_input.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://researchportal.hw.ac.uk/en/publications/energy-recovery-through-the-condensate-of-air-conditioning-machin/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.condensate_l_h/d.rate_l_h_per_latent_kw,d.conditional_latent_kw);near(1/d.rate_l_h_per_latent_kw,d.conditional_latent_kw_h_per_l);assert.equal(d.actual_electric_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
