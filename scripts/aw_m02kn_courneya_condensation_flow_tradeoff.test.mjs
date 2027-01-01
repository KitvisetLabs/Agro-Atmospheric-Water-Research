import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kn_courneya_condensation_flow_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US4351651A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.synthetic_flow_m3_h.forEach((v,i)=>near(v*d.synthetic_removal_g_m3[i],d.conditional_mass_g_h[i]));assert.ok(d.synthetic_removal_g_m3[1]>d.synthetic_removal_g_m3[0]&&d.conditional_mass_g_h[1]<d.conditional_mass_g_h[0]);assert.equal(d.actual_airflow,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
