import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jk_entezari_three_phase_mass_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.mtener.2019.07.001");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.introduction_collected_water_g/d.abstract_prototype_sorbent_g,d.conditional_liquid_g_g_if_2g);near(d.introduction_collected_water_g/d.introduction_sorbent_g,d.conditional_liquid_g_g_if_2_1g);assert.equal(d.actual_denominator_g,null);assert.equal(d.actual_daily_liquid,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
