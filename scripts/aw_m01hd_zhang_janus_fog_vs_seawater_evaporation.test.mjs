import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hd_zhang_janus_fog_vs_seawater_evaporation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.desal.2022.115975");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_rate_mg_cm2_h*0.01,d.fog_rate_kg_m2_h);near(d.fog_rate_kg_m2_h*d.synthetic_area_m2*1000,d.synthetic_fog_g_h);near(d.seawater_evap_kg_m2_h*d.synthetic_area_m2*1000,d.synthetic_evap_g_h);assert.ok(d.synthetic_evap_g_h<d.synthetic_fog_g_h);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
