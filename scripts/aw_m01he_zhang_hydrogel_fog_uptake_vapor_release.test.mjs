import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01he_zhang_hydrogel_fog_uptake_vapor_release.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.cej.2023.143330");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_uptake_g_g/d.uptake_h,d.conditional_mean_g_g_h);near(d.synthetic_dry_mass_g*d.fog_uptake_g_g/1000,d.conditional_uptake_kg);near(d.solar_release_kg_m2_h*d.synthetic_area_m2,d.conditional_vapor_kg_h);assert.ok(d.seawater_evap_lower_kg_m2_h>d.solar_release_kg_m2_h);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
