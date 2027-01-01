import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03iy_guan_biomass_sorbent_release.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202420319");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_low_g_g*d.desorption_pct/100,d.conditional_released_low_g_g);near(d.uptake_high_g_g*d.desorption_pct/100,d.conditional_released_high_g_g);assert.equal(d.actual_tank_recovery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
