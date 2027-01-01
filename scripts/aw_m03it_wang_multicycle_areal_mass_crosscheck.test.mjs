import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03it_wang_multicycle_areal_mass_crosscheck.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.xcrp.2022.100879");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_l_m2_day/d.reported_g_g_day,d.conditional_mass_kg_m2);near(10*d.reported_l_m2_day,d.conditional_10m2_l_day);near(d.conditional_10m2_l_day/d.reported_g_g_day,d.conditional_10m2_mass_kg);assert.equal(d.actual_field_l,null);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
