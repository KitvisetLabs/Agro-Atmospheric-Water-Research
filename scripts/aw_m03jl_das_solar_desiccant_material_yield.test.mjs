import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jl_das_solar_desiccant_material_yield.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1088/1757-899X/1130/1/012054");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.silica_to_clay,d.silica_ml_kg_day/d.clay_ml_kg_day);near(d.alumina_to_clay,d.alumina_ml_kg_day/d.clay_ml_kg_day);near(d.conditional_silica_l_day,d.silica_ml_kg_day*d.hypothetical_sorbent_kg/1000);near(d.conditional_alumina_l_day,d.alumina_ml_kg_day*d.hypothetical_sorbent_kg/1000);near(d.conditional_clay_l_day,d.clay_ml_kg_day*d.hypothetical_sorbent_kg/1000);assert.equal(d.actual_wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
