import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03iw_zhang_hydrogel_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adma.202522241");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_30pct_g_g/d.uptake_hours_30pct,d.mean_g_g_h);near(d.day_l_m2/d.evap_kg_m2_h,d.conditional_equivalent_hours);assert.equal(d.tank_recovery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
