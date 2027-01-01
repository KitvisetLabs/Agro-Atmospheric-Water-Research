import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lp_leite_digitaria_salinity_taxon_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1590/1807-1929/agriambi.v27n1p26-33");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.soil_extract_mean_ec_ds_m[i]-d.irrigation_ec_ds_m[i],d.conditional_differences[i]);near(d.factor_levels[0]*d.factor_levels[1]*d.replicates,d.conditional_treatment_units);assert.equal(d.actual_pangola_identity,null);assert.equal(d.actual_safe_water_ec,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
