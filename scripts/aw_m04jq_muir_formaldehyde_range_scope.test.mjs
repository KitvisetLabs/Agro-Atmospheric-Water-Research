import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jq_muir_formaldehyde_range_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/1994973/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.formaldehyde_mg_l[1]/d.formaldehyde_mg_l[0],d.conditional_range_ratio);near(d.formaldehyde_mg_l[0]*d.synthetic_water_l,d.conditional_formaldehyde_mass_mg[0]);near(d.formaldehyde_mg_l[1]*d.synthetic_water_l,d.conditional_formaldehyde_mass_mg[1]);assert.equal(d.actual_total_formaldehyde,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
