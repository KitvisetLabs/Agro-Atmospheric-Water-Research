import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04er_nasution_condensate_tds_copper_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04ER");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.22441/ijimeam.v6i2.23744");});
test('source-scope arithmetic and controls',()=>{near(d.reported_annual_estimate_L/d.reported_max_L_day,d.conditional_annual_days_equivalent);near(d.reported_max_L_day/d.reported_units,d.conditional_unit_day_L);near(d.reported_Cu_mg_L-d.reported_TDS_mg_L,d.conditional_Cu_minus_TDS_mg_L);assert.equal(d.actual_paired_analyte_scope,null);assert.equal(d.actual_qualified_crop_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
