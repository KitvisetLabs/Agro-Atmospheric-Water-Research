import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jk_gunawan_tec_air_mass_vs_water_loop.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.unhas.ac.id/id/eprint/32246/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.air_mass_kg_h,d.air_mass_kg_s*3600);near(d.water_loop_mass_kg_h,d.water_loop_mass_kg_s*3600);near(d.conditional_output_g_per_kg_air,d.output_ml_h/d.air_mass_kg_h);near(d.conditional_water_loop_ratio,d.output_ml_h/(d.water_loop_mass_kg_h*1000));assert.equal(d.actual_water_capture_fraction,null);assert.equal(d.actual_wall_energy_kwh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
