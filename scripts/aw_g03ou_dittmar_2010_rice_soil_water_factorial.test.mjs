import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ou_dittmar_2010_rice_soil_water_factorial.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03OU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/21043519/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.field_harvest_years.length,3);near(d.synthetic_yield_as_index[0][1]-d.synthetic_yield_as_index[0][0],d.synthetic_water_contrast_low_soil);near(d.synthetic_yield_as_index[1][1]-d.synthetic_yield_as_index[1][0],d.synthetic_water_contrast_high_soil);near(d.synthetic_water_contrast_high_soil-d.synthetic_water_contrast_low_soil,d.synthetic_interaction);assert.equal(d.actual_grain_as_concentration,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
