import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gx_jones_pangola_irrigation_extrapolation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1071/EA9900599");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.modeled_unconstrained_gain_kg_ha_yr-d.modeled_inrange_gain_kg_ha_yr,d.modeled_gain_difference);near(d.modeled_unconstrained_n-d.nitrogen_range_kg_ha_yr[1],d.modeled_n_extrapolation);assert.ok(d.modeled_unconstrained_n>d.nitrogen_range_kg_ha_yr[1]);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
