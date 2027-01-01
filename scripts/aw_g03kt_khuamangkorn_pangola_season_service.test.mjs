import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kt_khuamangkorn_pangola_season_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/research/research2551.pdf#page=136");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.voluntary_trial_producers/d.cooperative_producers*100,d.conditional_participation_pct);assert.equal(d.actual_irrigation_deficit_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
