import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hx_queensland1962_pangola_stocking_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.daf.qld.gov.au/id/eprint/10377/1/QDAS_Annual%20Report_1961-1962.pdf#page=16");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(1/d.acres_per_beast,d.beast_per_acre);near(d.beast_per_acre/d.ha_per_acre,d.conditional_beast_per_ha);assert.equal(d.pangola_stand_loss_reported,false);assert.equal(d.centro_poor_reported,true);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
