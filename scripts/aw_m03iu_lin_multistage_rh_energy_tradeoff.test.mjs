import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03iu_lin_multistage_rh_energy_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nature.com/articles/s41467-025-66053-8.pdf#page=7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.gross_kg_day[i]*d.specific_kwh_kg[i],d.conditional_kwh_day[i]);near(d.gross_kg_day[2]-d.gross_kg_day[1],d.triple_vs_dual_increment_kg);near(d.conditional_kwh_day[2]-d.conditional_kwh_day[1],d.triple_vs_dual_increment_kwh);near(d.triple_vs_dual_increment_kwh/d.triple_vs_dual_increment_kg,d.conditional_marginal_kwh_kg);assert.equal(d.actual_site_lcow,null);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
