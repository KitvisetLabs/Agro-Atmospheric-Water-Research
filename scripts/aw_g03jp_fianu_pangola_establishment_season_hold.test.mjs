import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jp_fianu_pangola_establishment_season_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ugspace.ug.edu.gh/server/api/core/bitstreams/84cbddaa-5dc4-4e79-a560-8eaf7cc5ecf2/content#page=72");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pangola_kg_dm_ha/d.buffel_kg_dm_ha,d.pangola_fraction);near(d.buffel_kg_dm_ha-d.pangola_kg_dm_ha,d.delta_kg_dm_ha);assert.equal(d.minor_1974_pangola_establishment,'reported failed growth');assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
