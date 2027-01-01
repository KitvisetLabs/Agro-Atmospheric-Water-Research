import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jc_brassard_carbon_pressure_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adsu.202300309");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.new_gg/d.old_gg,d.conditional_ratio);near(d.new_gg-d.old_gg,d.delta_gg);assert.ok(d.abstract_old_rel_pressure_pct!==d.conclusion_old_rel_pressure_pct);assert.equal(d.matched_pressure_old,null);assert.equal(d.condensed_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
