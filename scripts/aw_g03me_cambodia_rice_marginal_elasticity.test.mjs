import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03me_cambodia_rice_marginal_elasticity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ME");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ageconsearch.umn.edu/record/126321/files/Wokker_Santos_Bansok_IAAE%20_2_.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.hypothetical_input_factor**d.abstract_wet_elasticity[i],d.wet_output_factor[i]);near(d.hypothetical_input_factor**d.dry_conditional_elasticity,d.dry_output_factor);assert.ok(d.abstract_wet_elasticity[1]!==d.conclusion_wet_elasticity[1]);assert.equal(d.actual_marginal_yield_kg,null);assert.equal(d.actual_delivery_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
