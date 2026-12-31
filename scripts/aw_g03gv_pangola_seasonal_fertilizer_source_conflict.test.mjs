import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gv_pangola_seasonal_fertilizer_source_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.iniap.gob.ec/server/api/core/bitstreams/2c69b2be-b2c5-4a8b-9556-1b5f42b1857f/content#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.urea_spanish_kg_ha*d.urea_n_fraction,d.conditional_n_kg_ha[0]);near(d.urea_english_kg_ha*d.urea_n_fraction,d.conditional_n_kg_ha[1]);for(let i=0;i<2;i++)near(d.conditional_n_kg_ha[i]/d.split_count,d.conditional_n_per_split_kg_ha[i]);assert.equal(d.treatments*d.reps,d.conditional_per_grass_cells);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
