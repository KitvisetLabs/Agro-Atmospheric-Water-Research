import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ib_antonio_medina_pangola_main_effect_unit_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.ujat.mx/rera/en/article/download/4120/1864/31487#page=6");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.DM_main_kg_ha[i]/1000,d.conditional_DM_t_ha[i]);near(d.conditional_DM_t_ha[i]-d.DM_printed_t_ha[i],d.conditional_unit_residual_t_ha[i]);}near(d.DM_main_kg_ha[2]/d.DM_main_kg_ha[0]-1,d.conditional_high_low_gain);near(d.n_main_DM_kg_ha[0]/d.n_main_DM_kg_ha[1]-1,d.conditional_n208_vs300_gain);assert.ok(d.conditional_unit_residual_t_ha[2]>.05);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
