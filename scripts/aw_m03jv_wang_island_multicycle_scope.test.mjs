import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jv_wang_island_multicycle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0043135421012239");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.monocycle_kg_d/d.monocycle_kg_kg_d,d.conditional_sorbent_mass_kg[0]);near(d.multicycle_kg_d/d.multicycle_kg_kg_d,d.conditional_sorbent_mass_kg[1]);near(d.multicycle_kg_d/d.monocycle_kg_d,14/13);near(d.multi_eff_pct-d.mono_eff_abstract_pct,6.8);near(d.multi_eff_pct-d.mono_eff_conclusion_pct,6.6);assert.ok((d.multicycle_kg_d/d.monocycle_kg_d-1)*100<d.reported_same_condition_gain_range_pct[0]);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
