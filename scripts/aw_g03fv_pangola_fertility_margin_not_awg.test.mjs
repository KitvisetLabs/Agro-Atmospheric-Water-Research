import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fv_pangola_fertility_margin_not_awg.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/research/research2553.pdf#page=140");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.DM_kg_rai_year/d.cuts,810.1428571428571);near(d.profit_gain_THB_rai_crop/d.hay_gain_kg_rai_crop,1.5133928571428572);assert.equal(d.protein_pct,7.9);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
