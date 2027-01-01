import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pu_rice_within_field_variability_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/21236535/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.high_as_groundwater_sites/d.sites,d.conditional_sample_fraction);for(let i=0;i<2;i++)near(d.fictional_low_mg_kg*d.grain_within_field_fold[i],d.conditional_high_mg_kg[i]);assert.equal(d.actual_pair,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
