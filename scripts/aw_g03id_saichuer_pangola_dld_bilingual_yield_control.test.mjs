import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03id_saichuer_pangola_dld_bilingual_yield_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ID");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/research/research2561.pdf#page=189");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.annual_DM_kg_rai[i].reduce((a,b)=>a+b)/3,d.conditional_means_kg_rai[i]);assert.ok(Math.abs(d.conditional_means_kg_rai[i]-d.printed_DM_kg_rai[i])<.01);}near(d.printed_DM_kg_rai[1]-d.english_abstract_T2_kg_rai,d.conditional_T2_bilingual_gap_kg_rai);assert.ok(d.thai_abstract_bulk_Mg_m3[0]!==d.english_abstract_bulk_Mg_m3[0]);near(d.thai_abstract_bulk_Mg_m3[2],d.english_abstract_bulk_Mg_m3[2]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
