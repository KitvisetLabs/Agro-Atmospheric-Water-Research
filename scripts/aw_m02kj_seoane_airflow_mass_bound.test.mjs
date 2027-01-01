import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kj_seoane_airflow_mass_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US20120073320A1/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.air_cfm_per_fan.forEach((v,i)=>near(v*d.m3_per_ft3*60*d.synthetic_extracted_g_m3/1000,d.conditional_kg_h[i]));assert.equal(d.actual_removed_g_m3,null);assert.equal(d.actual_watt,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
