import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03in_chen_cellulose_uptake_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.carbpol.2025.124874");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.abstract_uptake_g_g-d.conclusion_uptake_g_g,.36);near(d.conclusion_uptake_g_g/d.abstract_uptake_g_g,.9238900634249471);near(d.evaporation_kg_m2_h/(d.irradiance_mw_cm2*.01),d.conditional_lab_kg_kwh);assert.equal(d.matched_condensation_efficiency,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
