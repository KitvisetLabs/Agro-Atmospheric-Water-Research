import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03iv_lopez_pangola_pk_split_fixed_total.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://uknowledge.uky.edu/igc/1977/sess7/46/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.P2O5_kg_ha_year/d.PK_splits[3],33.3333333333);near(d.K2O_kg_ha_year/d.PK_splits[3],41.6666666667);assert.equal(d.P2O5_kg_ha_year/d.PK_splits[1],100);assert.equal(d.K2O_kg_ha_year/d.PK_splits[1],125);assert.equal(d.actual_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
