import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gq_fisak_2006_air_liquid_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.17221/473-SWR");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.nitrate_air_ug_m3/d.lwc_g_m3*d.assumed_water_density_kg_l,d.conditional_liquid_mg_l[0]);near(d.sulfate_air_ug_m3/d.lwc_g_m3*d.assumed_water_density_kg_l,d.conditional_liquid_mg_l[1]);assert.equal(d.rime_sample_count+d.fog_sample_count,11);assert.ok(d.conditional_liquid_mg_l[0]>d.nitrate_air_ug_m3);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
