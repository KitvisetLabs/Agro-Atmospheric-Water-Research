import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hc_tsujiguchi_desiccant_heat_step_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0140700719301100");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.hot_water_c[i+1]-d.hot_water_c[i],d.increments_k[i]);near(d.synthetic_mass_kg*d.synthetic_cp_kj_kg_k*d.increments_k[i],d.synthetic_sensible_kj[i])}assert.equal(d.actual_regeneration_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
