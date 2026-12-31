import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hs_fu_aerogel_kinetic_uptake.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsami.4c05041");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_g_g[0]/d.uptake_h[0],.4);near((d.uptake_g_g[1]-d.uptake_g_g[0])/(d.uptake_h[1]-d.uptake_h[0]),.9/9.5);near(d.irradiance_w_m2*d.irradiance_h/1000,2);assert.equal(d.actual_collected_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
