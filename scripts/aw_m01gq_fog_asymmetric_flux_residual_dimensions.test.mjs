import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gq_fog_asymmetric_flux_residual_dimensions.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.surfin.2026.109273");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.flux_mg_cm2_h*0.01,d.flux_kg_m2_h);near(d.residual_mg_cm3,d.residual_kg_m3);near(d.residual_kg_m3*d.synthetic_thickness_m,d.synthetic_residual_kg_m2);near(d.synthetic_residual_kg_m2/d.flux_kg_m2_h,d.synthetic_hours);assert.equal(d.actual_retention_time,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
