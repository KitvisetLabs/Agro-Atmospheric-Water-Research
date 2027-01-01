import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jo_waldman_acid_fog_ph_activity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/17791587/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.source_ph_range[1]-d.source_ph_range[0]),d.conditional_h_activity_ratio);near(10**(-d.source_ph_range[0]),d.conditional_h_activity_molar_proxy[0]);near(10**(-d.source_ph_range[1]),d.conditional_h_activity_molar_proxy[1]);assert.equal(d.actual_buffering_capacity,null);assert.equal(d.actual_treatment_dose,null);assert.equal(d.actual_tank_ph,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
