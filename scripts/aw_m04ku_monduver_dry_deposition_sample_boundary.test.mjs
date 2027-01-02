import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ku_monduver_dry_deposition_sample_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0169809521001885");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.campaign_months/12,d.conditional_year_equivalent);near(d.synthetic_preexisting_mg/d.synthetic_water_l,d.synthetic_clean_mg_l);near((d.synthetic_preexisting_mg+d.synthetic_surface_mg)/d.synthetic_water_l,d.synthetic_exposed_mg_l);assert.equal(d.source_conditions.length,4);assert.equal(d.source_contaminant_concentrations,null);assert.equal(d.source_exposed_exception,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
