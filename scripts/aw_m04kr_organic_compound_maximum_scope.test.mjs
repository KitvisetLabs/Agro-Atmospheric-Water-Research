import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kr_organic_compound_maximum_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://authors.library.caltech.edu/records/29avk-8vp90");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.riverside_formaldehyde_max_umol_l*d.formaldehyde_g_mol/1000,d.conditional_max_mg_l);for(let i=0;i<2;i++)near(d.stratus_formaldehyde_umol_l[i]*d.formaldehyde_g_mol/1000,d.conditional_stratus_mg_l[i]);near(d.riverside_formaldehyde_max_umol_l/d.stratus_formaldehyde_umol_l[1],d.ratio_vs_stratus_high);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
