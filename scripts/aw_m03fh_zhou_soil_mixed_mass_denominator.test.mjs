import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fh_zhou_soil_mixed_mass_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jenvman.2025.126948");});
test('source-scope arithmetic and controls',()=>{near(d.study_mix_percent/100*d.material_uptake_g_g,d.conditional_only_sorbent_mix_uptake_g_g);near(d.study_soil_uptake_g_g-d.conditional_only_sorbent_mix_uptake_g_g,d.conditional_difference_g_g);assert.notEqual(d.material_conditions_C_RH[0],d.soil_conditions_C_RH[0]);assert.equal(d.actual_plant_water_consumed,null);assert.equal(d.actual_atmospheric_origin_fraction,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
