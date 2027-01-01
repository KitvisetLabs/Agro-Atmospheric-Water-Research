import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oq_dittmar_2007_paddy_soil_heterogeneity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/17937268/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.topsoil_as_max_mg_kg/d.topsoil_as_min_mg_kg,d.topsoil_range_ratio);near(d.topsoil_as_max_mg_kg-d.topsoil_as_min_mg_kg,d.topsoil_range_difference_mg_kg);assert.equal(d.actual_soil_mass_kg,null);assert.equal(d.actual_soil_as_stock,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
