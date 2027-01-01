import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lj_pretoria_digitaria_taxon_ddm.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.wrc.org.za/wp-content/uploads/mdocs/573-1-02.pdf#page=93");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.w1_w4_ddm_t_ha_1996_97[0]/d.w1_w4_ddm_t_ha_1996_97[1],d.conditional_w1_w4_yield_ratio[0]);near(d.w1_w4_ddm_t_ha_1997_98[0]/d.w1_w4_ddm_t_ha_1997_98[1],d.conditional_w1_w4_yield_ratio[1]);near(d.w1_w4_1996_97_wue_kg_ha_mm[0]/d.w1_w4_1996_97_wue_kg_ha_mm[1],d.conditional_w1_w4_wue_ratio);assert.equal(d.pangola_cultivar_identity,null);assert.equal(d.actual_pangola_water,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
