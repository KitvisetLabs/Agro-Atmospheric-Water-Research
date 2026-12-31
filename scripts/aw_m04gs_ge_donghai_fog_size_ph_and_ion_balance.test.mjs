import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gs_ge_donghai_fog_size_ph_and_ion_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3389/fenvs.2022.1003669");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.vwm_ph[0]-d.vwm_ph[2]),d.conditional_h_small_to_large);near(10**(d.vwm_ph[1]-d.vwm_ph[2]),d.conditional_h_small_to_medium);for(let i=0;i<3;i++)near(100-d.reported_anion_cation_equiv_pct[i],d.conditional_missing_equiv_pct[i]);assert.ok(d.conditional_missing_equiv_pct[2]>d.conditional_missing_equiv_pct[0]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
